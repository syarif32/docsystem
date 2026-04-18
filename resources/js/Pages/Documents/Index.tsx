import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import { PageProps } from '@/types';
import { useState, useEffect } from 'react';
import DragDropUploadModal from '@/Components/DragDropUploadModal';
import DocumentPreview from '@/Components/DocumentPreview';
import ShareModal from '@/Components/ShareModal';
import axios from 'axios';

interface Document {
    id: number;
    name: string;
    file_path: string;
    extension: string;
    size: number;
    visibility: string;
    folder_id: number | null;
    created_at: string;
    updated_at: string;
    is_stegoed?: boolean;
    tags?: Array<{
        id: number;
        name: string;
    }>;
}

interface Folder {
    id: number;
    name: string;
    parent_id: number | null;
    children?: Folder[];
}

interface Owner {
    id: number;
    name: string;
    email: string;
}

interface DocumentsPageProps extends PageProps {
    documents: Document[];
    folders: Folder[];
    owners: Owner[];
    rightFolders: Folder[];
}

export default function Index({
    auth,
    documents,
    folders,
    owners,
    rightFolders,
}: DocumentsPageProps) {
    const [showUploadModal, setShowUploadModal] = useState(false);
    const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
    const [showPreview, setShowPreview] = useState(false);
    const [editingDocument, setEditingDocument] = useState<number | null>(null);
    const [editName, setEditName] = useState('');
    const [showShareModal, setShowShareModal] = useState(false);
    const [documentToShare, setDocumentToShare] = useState<{id: number; name: string} | null>(null);
    const [watchedDocuments, setWatchedDocuments] = useState<number[]>([]);

    const handleUploadSuccess = () => {
        router.reload();
    };

    const handlePreview = (document: Document) => {
        setSelectedDocument(document);
        setShowPreview(true);
    };

    const handleEdit = (document: Document) => {
        setEditingDocument(document.id);
        setEditName(document.name);
    };

    const handleSaveEdit = async (documentId: number) => {
        try {
            await axios.put(`/documents/${documentId}`, {
                name: editName,
            });
            setEditingDocument(null);
            router.reload();
        } catch (error) {
            console.error('Failed to update document:', error);
        }
    };

    const handleDelete = async (documentId: number, documentName: string) => {
        if (!confirm(`Apakah Anda yakin ingin menghapus dokumen "${documentName}"?`)) return;

        try {
            await axios.delete(`/documents/${documentId}`);
            router.reload();
        } catch (error) {
            console.error('Failed to delete document:', error);
        }
    };

    const handleDownload = (document: Document) => {
        const fileUrl = document.file_path.startsWith('http') 
            ? document.file_path 
            : `/${document.file_path}`;
        
        const link = window.document.createElement('a');
        link.href = fileUrl;
        link.download = document.name;
        link.click();
    };

    const handleShare = (document: Document) => {
        setDocumentToShare({
            id: document.id,
            name: document.name,
        });
        setShowShareModal(true);
    };

    const formatFileSize = (bytes: number) => {
        if (bytes === 0) return '0 Byte';
        const k = 1024;
        const sizes = ['Byte', 'KB', 'MB', 'GB', 'TB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const checkIfWatched = async (documentId: number) => {
        try {
            const response = await axios.get(`/documents/${documentId}/is-watched`);
            return response.data.is_watched;
        } catch (error) {
            console.error('Failed to check if document is watched:', error);
            return false;
        }
    };

    const handleWatch = async (documentId: number) => {
        try {
            await axios.post(`/documents/${documentId}/watch`);
            setWatchedDocuments(prev => [...prev, documentId]);
        } catch (error) {
            console.error('Failed to watch document:', error);
        }
    };

    const handleUnwatch = async (documentId: number) => {
        try {
            await axios.delete(`/documents/${documentId}/unwatch`);
            setWatchedDocuments(prev => prev.filter(id => id !== documentId));
        } catch (error) {
            console.error('Failed to unwatch document:', error);
        }
    };

    // Load watched documents on component mount
    useEffect(() => {
        const loadWatchedDocuments = async () => {
            const watched = [];
            for (const doc of documents) {
                const isWatched = await checkIfWatched(doc.id);
                if (isWatched) {
                    watched.push(doc.id);
                }
            }
            setWatchedDocuments(watched);
        };
        loadWatchedDocuments();
    }, [documents]);

    // Helper untuk merender SVG Ikon File berdasarkan Ekstensi
    const getFileIcon = (extension: string) => {
        const ext = extension?.toLowerCase();
        if (['pdf'].includes(ext)) return <svg className="w-8 h-8 text-red-500" fill="currentColor" viewBox="0 0 24 24"><path d="M8.267 14.68c-.184 0-.308.018-.372.036v1.178c.076.018.171.023.302.023.479 0 .774-.242.774-.651 0-.366-.254-.586-.704-.586zm3.487.012c-.2 0-.33.018-.407.036v2.61c.077.018.201.018.313.018.817.006 1.349-.444 1.349-1.396.006-.83-.479-1.268-1.255-1.268z" /><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zM9.498 16.19c-.309.29-.765.42-1.473.42H7.4v-4.02h1.4c.593 0 1.04.108 1.32.336.255.232.384.558.384.955 0 .445-.148.86-.606 1.309zm3.473 1.48h-1.4V12.6h1.523c.895 0 1.446.225 1.761.564.314.332.473.806.473 1.441 0 .61-.13 1.079-.379 1.397-.307.397-.84.668-1.978.668zm4.185-3.32h-1.456v1.782h-1.077V12.6h2.72v.928h-1.643v1.012h1.456v.81z" /><path d="M13 9V3.5L18.5 9H13z" fillOpacity="0.3"/></svg>;
        if (['xls', 'xlsx', 'csv'].includes(ext)) return <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zm-1.8 15.6l-1.5-3.3h-.1l-1.5 3.3H7.5l2.3-4.5-2.1-4.1h1.7l1.2 2.7h.1l1.2-2.7h1.6l-2.1 4.2 2.3 4.4h-1.5z"/><path d="M13 9V3.5L18.5 9H13z" fillOpacity="0.3"/></svg>;
        if (['doc', 'docx'].includes(ext)) return <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zm3 16H7v-2h10v2zm0-4H7v-2h10v2zm-4-4H7V8h6v2z"/><path d="M13 9V3.5L18.5 9H13z" fillOpacity="0.3"/></svg>;
        if (['jpg', 'jpeg', 'png', 'gif', 'svg'].includes(ext)) return <svg className="w-8 h-8 text-purple-500" fill="currentColor" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zM8.5 11c-.83 0-1.5-.67-1.5-1.5S7.67 8 8.5 8s1.5.67 1.5 1.5S9.33 11 8.5 11zm8.5 7H7l3-4 2 2.5 3-4 3 5.5z"/><path d="M13 9V3.5L18.5 9H13z" fillOpacity="0.3"/></svg>;
        if (['zip', 'rar', '7z'].includes(ext)) return <svg className="w-8 h-8 text-amber-600" fill="currentColor" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zm-4 2h2v2h-2V4zm-2 2h2v2H8V6zm2 2h2v2h-2V8zm-2 2h2v2H8v-2zm2 2h2v2h-2v-2zm-2 2h2v2H8v-2zm4 4H7v-2h8v2z"/><path d="M13 9V3.5L18.5 9H13z" fillOpacity="0.3"/></svg>;
        return <svg className="w-8 h-8 text-slate-400" fill="currentColor" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zM6 20V4h7v5h5v11H6z"/></svg>;
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h2 className="text-xl font-bold leading-tight text-slate-800">
                            Pusat Dokumen
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">Unggah, amankan, dan bagikan file korporat Anda.</p>
                    </div>
                    <button 
                        onClick={() => setShowUploadModal(true)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg shadow-sm shadow-blue-500/30 transition-all w-full sm:w-auto justify-center"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                        </svg>
                        Unggah Dokumen
                    </button>
                </div>
            }
        >
            <Head title="Dokumen - StegoDMS" />

            <div className="py-8">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    
                    <div className="bg-white shadow-sm border border-slate-200 sm:rounded-2xl overflow-hidden">
                        {documents.length === 0 ? (
                            /* Empty State */
                            <div className="py-20 text-center px-4">
                                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-50 mb-6">
                                    <svg className="w-10 h-10 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-slate-800 mb-2">Belum ada dokumen</h3>
                                <p className="text-slate-500 mb-8 max-w-md mx-auto">
                                    Anda belum memiliki file di dalam sistem. Mulai dengan mengunggah dokumen baru ke *Cloud*.
                                </p>
                                <button 
                                    onClick={() => setShowUploadModal(true)}
                                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-white text-blue-600 font-semibold border-2 border-blue-100 hover:border-blue-200 hover:bg-blue-50 rounded-xl transition-all"
                                >
                                    Unggah Berkas Pertama
                                </button>
                            </div>
                        ) : (
                            /* Data Table */
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-slate-200">
                                    <thead className="bg-slate-50 border-b border-slate-200">
                                        <tr>
                                            <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Nama Dokumen</th>
                                            <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Ukuran</th>
                                            <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Label</th>
                                            <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Terakhir Diunggah</th>
                                            <th className="px-6 py-4 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Tindakan</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100 bg-white">
                                        {documents.map((document) => (
                                            <tr key={document.id} className="hover:bg-slate-50/50 transition-colors group">
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="flex items-center">
                                                        <div className="mr-4 flex-shrink-0">
                                                            {getFileIcon(document.extension)}
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            {editingDocument === document.id ? (
                                                                <div className="flex items-center gap-2">
                                                                    <input
                                                                        type="text"
                                                                        value={editName}
                                                                        onChange={(e) => setEditName(e.target.value)}
                                                                        className="rounded-md border-slate-300 text-sm shadow-sm focus:border-blue-500 focus:ring-blue-500 py-1 px-2 w-48"
                                                                        autoFocus
                                                                    />
                                                                    <button
                                                                        onClick={() => handleSaveEdit(document.id)}
                                                                        className="p-1 text-green-600 bg-green-50 rounded hover:bg-green-100 transition-colors"
                                                                        title="Simpan"
                                                                    >
                                                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                                                    </button>
                                                                    <button
                                                                        onClick={() => setEditingDocument(null)}
                                                                        className="p-1 text-red-600 bg-red-50 rounded hover:bg-red-100 transition-colors"
                                                                        title="Batal"
                                                                    >
                                                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                                                                    </button>
                                                                </div>
                                                            ) : (
                                                                <>
                                                                    <div className="flex items-center gap-2">
                                                                        <span className="text-sm font-bold text-slate-800 truncate block max-w-xs" title={document.name}>
                                                                            {document.name}
                                                                        </span>
                                                                        {document.is_stegoed && (
                                                                            <span
                                                                                title="Dokumen diamankan dengan StegoLock"
                                                                                className="inline-flex items-center gap-1 rounded-full border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-[10px] font-bold text-indigo-700 uppercase tracking-wider"
                                                                            >
                                                                                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" /></svg>
                                                                                Aman
                                                                            </span>
                                                                        )}
                                                                    </div>
                                                                    <div className="text-xs font-medium text-slate-400 mt-0.5">
                                                                        {document.extension?.toUpperCase() || 'FILE'}
                                                                    </div>
                                                                </>
                                                            )}
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 font-medium">
                                                    {formatFileSize(document.size)}
                                                </td>
                                                <td className="px-6 py-4 text-sm">
                                                    <div className="flex flex-wrap gap-1">
                                                        {document.tags && document.tags.length > 0 ? (
                                                            document.tags.map((tag) => (
                                                                <span
                                                                    key={tag.id}
                                                                    className="inline-flex items-center rounded-md border border-blue-100 bg-blue-50 px-2 py-1 text-xs font-semibold text-blue-700"
                                                                >
                                                                    {tag.name}
                                                                </span>
                                                            ))
                                                        ) : (
                                                            <span className="text-slate-400 text-xs italic">-</span>
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                                    {formatDate(document.created_at)}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                                                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                        {/* Watch Button */}
                                                        <button
                                                            onClick={() => watchedDocuments.includes(document.id) ? handleUnwatch(document.id) : handleWatch(document.id)}
                                                            className={`p-1.5 rounded-lg transition-colors ${watchedDocuments.includes(document.id) ? 'text-amber-500 hover:bg-amber-50' : 'text-slate-400 hover:text-amber-500 hover:bg-amber-50'}`}
                                                            title={watchedDocuments.includes(document.id) ? 'Batal Pantau' : 'Pantau Dokumen'}
                                                        >
                                                            {watchedDocuments.includes(document.id) ? (
                                                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" /></svg>
                                                            ) : (
                                                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
                                                            )}
                                                        </button>
                                                        
                                                        {/* Edit Button */}
                                                        <button
                                                            onClick={() => handleEdit(document)}
                                                            className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                            title="Ubah Nama"
                                                        >
                                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                                                        </button>

                                                        {/* Share Button */}
                                                        <button
                                                            onClick={() => handleShare(document)}
                                                            className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                                                            title="Bagikan"
                                                        >
                                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" /></svg>
                                                        </button>

                                                        {/* Preview Button */}
                                                        <button
                                                            onClick={() => handlePreview(document)}
                                                            className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                                                            title="Pratinjau"
                                                        >
                                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                                        </button>

                                                        {/* Download Button */}
                                                        <button
                                                            onClick={() => handleDownload(document)}
                                                            className="p-1.5 text-slate-400 hover:text-cyan-600 hover:bg-cyan-50 rounded-lg transition-colors"
                                                            title="Unduh"
                                                        >
                                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                                                        </button>

                                                        {/* Delete Button */}
                                                        <button
                                                            onClick={() => handleDelete(document.id, document.name)}
                                                            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                            title="Hapus"
                                                        >
                                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Modals - Tidak diubah fungsinya */}
            <DragDropUploadModal
                show={showUploadModal}
                onClose={() => setShowUploadModal(false)}
                folders={rightFolders}
                onSuccess={handleUploadSuccess}
            />

            <DocumentPreview
                show={showPreview}
                onClose={() => setShowPreview(false)}
                document={selectedDocument}
            />

            {documentToShare && (
                <ShareModal
                    show={showShareModal}
                    onClose={() => setShowShareModal(false)}
                    documentId={documentToShare.id}
                    documentName={documentToShare.name}
                    onSuccess={() => {
                        setShowShareModal(false);
                        setDocumentToShare(null);
                    }}
                />
            )}
        </AuthenticatedLayout>
    );
}