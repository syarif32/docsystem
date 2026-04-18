import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import { PageProps } from '@/types';
import { useState, FormEventHandler } from 'react';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import TextInput from '@/Components/TextInput';
import InputLabel from '@/Components/InputLabel';
import Modal from '@/Components/Modal';

interface Category {
    id: number;
    name: string;
    slug: string;
    description?: string;
    created_at: string;
}

interface CategoriesPageProps extends PageProps {
    categories: Category[];
}

export default function Index({ auth, categories }: CategoriesPageProps) {
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [editingCategory, setEditingCategory] = useState<Category | null>(null);
    const [formData, setFormData] = useState({ name: '', description: '' });
    const [processing, setProcessing] = useState(false);

    const handleCreate: FormEventHandler = (e) => {
        e.preventDefault();
        setProcessing(true);

        router.post('/categories', formData, {
            onSuccess: () => {
                setShowCreateModal(false);
                setFormData({ name: '', description: '' });
            },
            onFinish: () => setProcessing(false),
        });
    };

    const handleEdit: FormEventHandler = (e) => {
        e.preventDefault();
        if (!editingCategory) return;

        setProcessing(true);

        router.put(`/categories/${editingCategory.id}`, formData, {
            onSuccess: () => {
                setShowEditModal(false);
                setEditingCategory(null);
                setFormData({ name: '', description: '' });
            },
            onFinish: () => setProcessing(false),
        });
    };

    const handleDelete = (id: number) => {
        if (!confirm('Apakah Anda yakin ingin menghapus kategori ini?')) return;

        router.delete(`/categories/${id}`);
    };

    const openEditModal = (category: Category) => {
        setEditingCategory(category);
        setFormData({ name: category.name, description: category.description || '' });
        setShowEditModal(true);
    };

    // Fungsi format tanggal lokal Indonesia
    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h2 className="text-xl font-bold leading-tight text-slate-800">
                            Manajemen Kategori
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">Kelola kategori untuk mengklasifikasikan dokumen Anda.</p>
                    </div>
                    <PrimaryButton 
                        onClick={() => setShowCreateModal(true)}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 shadow-sm shadow-blue-500/30 w-full sm:w-auto justify-center"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                        Tambah Kategori
                    </PrimaryButton>
                </div>
            }
        >
            <Head title="Kategori Dokumen - StegoDMS" />

            <div className="py-8">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    
                    {categories.length === 0 ? (
                        /* Empty State Design */
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-12 text-center max-w-3xl mx-auto mt-6">
                            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-50 mb-6">
                                <svg className="w-10 h-10 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-slate-800 mb-2">Belum ada kategori</h3>
                            <p className="text-slate-500 mb-8 max-w-md mx-auto">
                                Kategori membantu Anda menyusun dan menemukan dokumen dengan cepat. Mulai dengan membuat kategori pertama Anda.
                            </p>
                            <button
                                onClick={() => setShowCreateModal(true)}
                                className="inline-flex items-center gap-2 px-6 py-2.5 bg-white text-blue-600 font-semibold border-2 border-blue-100 hover:border-blue-200 hover:bg-blue-50 rounded-xl transition-all"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                                Buat Kategori Sekarang
                            </button>
                        </div>
                    ) : (
                        /* Grid Cards Design */
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {categories.map((category) => (
                                <div
                                    key={category.id}
                                    className="group flex flex-col justify-between bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-lg hover:border-blue-200 hover:shadow-blue-500/5 transition-all duration-300"
                                >
                                    <div>
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" /></svg>
                                                </div>
                                                <h3 className="text-lg font-bold text-slate-800 line-clamp-1" title={category.name}>
                                                    {category.name}
                                                </h3>
                                            </div>
                                        </div>
                                        
                                        <p className="text-sm text-slate-500 line-clamp-2 min-h-[40px]">
                                            {category.description ? category.description : <span className="italic text-slate-400">Tidak ada deskripsi.</span>}
                                        </p>
                                    </div>
                                    
                                    <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">
                                        <div className="text-xs font-medium text-slate-400">
                                            Dibuat: {formatDate(category.created_at)}
                                        </div>
                                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button
                                                onClick={() => openEditModal(category)}
                                                className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                                                title="Edit"
                                            >
                                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                                            </button>
                                            <button
                                                onClick={() => handleDelete(category.id)}
                                                className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                                                title="Hapus"
                                            >
                                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Modal Tambah Kategori */}
            <Modal show={showCreateModal} onClose={() => setShowCreateModal(false)} maxWidth="md">
                <form onSubmit={handleCreate} className="p-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                        </div>
                        <h2 className="text-lg font-bold text-slate-800">Tambah Kategori Baru</h2>
                    </div>

                    <div className="space-y-5">
                        <div>
                            <InputLabel htmlFor="name" value="Nama Kategori" className="text-sm font-semibold text-slate-700" />
                            <TextInput
                                id="name"
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="mt-1.5 block w-full border-slate-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg"
                                placeholder="Contoh: Keuangan, Laporan Tahunan..."
                                required
                                isFocused={true}
                            />
                        </div>

                        <div>
                            <InputLabel htmlFor="description" value="Deskripsi (Opsional)" className="text-sm font-semibold text-slate-700" />
                            <textarea
                                id="description"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                className="mt-1.5 block w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm placeholder-slate-400"
                                placeholder="Tuliskan keterangan singkat tentang kategori ini..."
                                rows={3}
                            />
                        </div>
                    </div>

                    <div className="mt-8 flex justify-end gap-3 pt-4 border-t border-slate-100">
                        <SecondaryButton 
                            onClick={() => setShowCreateModal(false)} 
                            disabled={processing}
                            className="bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                        >
                            Batal
                        </SecondaryButton>
                        <PrimaryButton 
                            disabled={processing}
                            className="bg-blue-600 hover:bg-blue-700 focus:ring-blue-500"
                        >
                            {processing ? 'Menyimpan...' : 'Simpan Kategori'}
                        </PrimaryButton>
                    </div>
                </form>
            </Modal>

            {/* Modal Edit Kategori */}
            <Modal show={showEditModal} onClose={() => setShowEditModal(false)} maxWidth="md">
                <form onSubmit={handleEdit} className="p-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                        </div>
                        <h2 className="text-lg font-bold text-slate-800">Ubah Kategori</h2>
                    </div>

                    <div className="space-y-5">
                        <div>
                            <InputLabel htmlFor="edit_name" value="Nama Kategori" className="text-sm font-semibold text-slate-700" />
                            <TextInput
                                id="edit_name"
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="mt-1.5 block w-full border-slate-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg"
                                required
                            />
                        </div>

                        <div>
                            <InputLabel htmlFor="edit_description" value="Deskripsi (Opsional)" className="text-sm font-semibold text-slate-700" />
                            <textarea
                                id="edit_description"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                className="mt-1.5 block w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm"
                                rows={3}
                            />
                        </div>
                    </div>

                    <div className="mt-8 flex justify-end gap-3 pt-4 border-t border-slate-100">
                        <SecondaryButton 
                            onClick={() => setShowEditModal(false)} 
                            disabled={processing}
                            className="bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                        >
                            Batal
                        </SecondaryButton>
                        <PrimaryButton 
                            disabled={processing}
                            className="bg-blue-600 hover:bg-blue-700 focus:ring-blue-500"
                        >
                            {processing ? 'Menyimpan...' : 'Perbarui Data'}
                        </PrimaryButton>
                    </div>
                </form>
            </Modal>
        </AuthenticatedLayout>
    );
}