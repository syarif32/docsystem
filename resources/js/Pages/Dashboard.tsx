import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';

interface RecentDocument {
    id: number;
    name: string;
    extension: string;
    size: number;
    created_at: string;
    is_stegoed: boolean;
    tags: Array<{ id: number; name: string }>;
}

interface Stats {
    documents: number;
    folders: number;
    categories: number;
    tags: number;
    stego_docs: number;
}

interface DashboardProps extends PageProps {
    stats: Stats;
    recentDocuments: RecentDocument[];
}

// Helper untuk format ukuran file
function formatBytes(bytes: number) {
    if (!bytes) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return (bytes / Math.pow(k, i)).toFixed(1) + ' ' + sizes[i];
}

// Komponen Badge Elegan untuk Ekstensi File
function FileBadge({ ext }: { ext: string }) {
    const extension = ext?.toLowerCase() || 'file';
    
    // Pemetaan warna profesional berdasarkan tipe file
    const colorMap: Record<string, string> = {
        pdf: 'bg-rose-50 text-rose-600 ring-rose-500/20',
        doc: 'bg-blue-50 text-blue-600 ring-blue-500/20',
        docx: 'bg-blue-50 text-blue-600 ring-blue-500/20',
        xls: 'bg-emerald-50 text-emerald-600 ring-emerald-500/20',
        xlsx: 'bg-emerald-50 text-emerald-600 ring-emerald-500/20',
        ppt: 'bg-orange-50 text-orange-600 ring-orange-500/20',
        pptx: 'bg-orange-50 text-orange-600 ring-orange-500/20',
        zip: 'bg-slate-100 text-slate-600 ring-slate-500/20',
        jpg: 'bg-purple-50 text-purple-600 ring-purple-500/20',
        png: 'bg-purple-50 text-purple-600 ring-purple-500/20',
    };

    const colorClass = colorMap[extension] || 'bg-gray-50 text-gray-600 ring-gray-500/20';

    return (
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ring-1 ring-inset ${colorClass}`}>
            <span className="text-xs font-bold uppercase tracking-wider">{extension.substring(0, 3)}</span>
        </div>
    );
}

// Komponen StatCard yang Diperbarui
interface StatCardProps {
    label: string;
    value: number;
    icon: React.ReactNode;
    href: string;
}

function StatCard({ label, value, icon, href }: StatCardProps) {
    return (
        <Link
            href={href}
            className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:ring-indigo-200"
        >
            <div className="absolute right-0 top-0 -mr-4 -mt-4 rounded-full bg-slate-50 p-6 opacity-50 transition-transform duration-500 group-hover:scale-150 group-hover:bg-indigo-50/50"></div>
            <div className="relative flex items-center justify-between">
                <div>
                    <p className="text-sm font-medium tracking-wide text-slate-500">{label}</p>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">{value.toLocaleString()}</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 text-slate-400 ring-1 ring-inset ring-slate-100 transition-colors duration-300 group-hover:bg-indigo-50 group-hover:text-indigo-600 group-hover:ring-indigo-100">
                    {icon}
                </div>
            </div>
        </Link>
    );
}

export default function Dashboard({ auth, stats, recentDocuments }: DashboardProps) {
    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <h2 className="text-2xl font-bold tracking-tight text-slate-900">Dashboard</h2>
                    <p className="text-sm text-slate-500">
                        Welcome back, <span className="font-semibold text-slate-700">{auth.user.name}</span>
                    </p>
                </div>
            }
        >
            <Head title="Dashboard" />

            <div className="py-8">
                <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">

                    {/* Stat cards Grid */}
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-5">
                        <StatCard
                            label="Documents"
                            value={stats.documents}
                            href={route('documents.index')}
                            icon={
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                                </svg>
                            }
                        />
                        <StatCard
                            label="Folders"
                            value={stats.folders}
                            href={route('folders.index')}
                            icon={
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z" />
                                </svg>
                            }
                        />
                        <StatCard
                            label="Categories"
                            value={stats.categories}
                            href={route('categories.index')}
                            icon={
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
                                </svg>
                            }
                        />
                        <StatCard
                            label="Tags"
                            value={stats.tags}
                            href={route('tags.index')}
                            icon={
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" />
                                </svg>
                            }
                        />
                        <StatCard
                            label="Stego Docs"
                            value={stats.stego_docs}
                            href={route('stego.index')}
                            icon={
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                                </svg>
                            }
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                        {/* Recent Documents Section */}
                        <div className="lg:col-span-2">
                            <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
                                <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
                                    <h3 className="text-base font-semibold text-slate-900">Recent Documents</h3>
                                    <Link
                                        href={route('documents.index')}
                                        className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
                                    >
                                        View all
                                    </Link>
                                </div>

                                {recentDocuments.length === 0 ? (
                                    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                                        <div className="rounded-full bg-slate-50 p-4 ring-1 ring-slate-100">
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-8 w-8 text-slate-400">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                                            </svg>
                                        </div>
                                        <p className="mt-4 text-sm font-medium text-slate-900">No documents found</p>
                                        <p className="mt-1 text-sm text-slate-500">Get started by uploading your first file.</p>
                                        <Link
                                            href={route('documents.index')}
                                            className="mt-6 inline-flex items-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                                        >
                                            Upload Document
                                        </Link>
                                    </div>
                                ) : (
                                    <ul className="divide-y divide-slate-100">
                                        {recentDocuments.map((doc) => (
                                            <li
                                                key={doc.id}
                                                className="group flex items-center justify-between gap-4 px-6 py-4 transition-colors hover:bg-slate-50"
                                            >
                                                <div className="flex items-center gap-4 min-w-0">
                                                    <FileBadge ext={doc.extension} />
                                                    <div className="min-w-0 flex-1">
                                                        <div className="flex items-center gap-2">
                                                            <span className="truncate text-sm font-medium text-slate-900 group-hover:text-indigo-600 transition-colors">
                                                                {doc.name}
                                                            </span>
                                                            {doc.is_stegoed && (
                                                                <span
                                                                    title="Steganographically encoded"
                                                                    className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-700/10"
                                                                >
                                                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-3 w-3">
                                                                        <path fillRule="evenodd" d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z" clipRule="evenodd" />
                                                                    </svg>
                                                                    Secure
                                                                </span>
                                                            )}
                                                        </div>
                                                        <div className="mt-1 flex items-center gap-2">
                                                            {doc.tags.length > 0 && (
                                                                <div className="flex flex-wrap gap-1">
                                                                    {doc.tags.slice(0, 2).map((t) => (
                                                                        <span key={t.id} className="text-xs text-slate-500 after:content-[',_'] last:after:content-['']">
                                                                            {t.name}
                                                                        </span>
                                                                    ))}
                                                                    {doc.tags.length > 2 && <span className="text-xs text-slate-400">+{doc.tags.length - 2} more</span>}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex shrink-0 flex-col items-end text-xs text-slate-500">
                                                    <span className="font-medium">{formatBytes(doc.size)}</span>
                                                    <time dateTime={doc.created_at} className="mt-1">
                                                        {new Date(doc.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                                                    </time>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </div>

                        {/* Quick Actions & Info Panel */}
                        <div className="space-y-6">
                            {/* Quick actions */}
                            <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
                                <div className="border-b border-slate-100 px-6 py-5">
                                    <h3 className="text-base font-semibold text-slate-900">Quick Actions</h3>
                                </div>
                                <div className="p-3">
                                    <Link href={route('documents.index')} className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-indigo-600">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-500 group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-colors">
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-4 w-4"><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" /></svg>
                                        </div>
                                        Upload Document
                                    </Link>
                                    <Link href={route('folders.index')} className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-indigo-600">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-500 group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-colors">
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-4 w-4"><path strokeLinecap="round" strokeLinejoin="round" d="M12 10.5v6m3-3H9m4.06-7.19l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z" /></svg>
                                        </div>
                                        New Folder
                                    </Link>
                                    <Link href={route('stego.encode.form')} className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-indigo-600">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 group-hover:bg-indigo-100 transition-colors">
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-4 w-4"><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>
                                        </div>
                                        Encode Document
                                    </Link>
                                    <Link href={route('stego.decode.form')} className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-indigo-600">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 group-hover:bg-indigo-100 transition-colors">
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-4 w-4"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5V6.75a4.5 4.5 0 119 0v3.75M3.75 21.75h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H3.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>
                                        </div>
                                        Decode Document
                                    </Link>
                                </div>
                            </div>

                            {/* Info panel */}
                            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-700 p-6 shadow-md ring-1 ring-indigo-500/50">
                                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/10 blur-2xl"></div>
                                <h3 className="text-base font-semibold text-white flex items-center gap-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-indigo-200">
                                        <path fillRule="evenodd" d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z" clipRule="evenodd" />
                                    </svg>
                                    StegoLock Security
                                </h3>
                                <p className="mt-3 text-sm leading-relaxed text-indigo-100">
                                    StegoLock hides encrypted documents inside carrier images using LSB steganography and AES-256-GCM encryption. 
                                </p>
                                <Link
                                    href={route('stego.index')}
                                    className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-white hover:text-indigo-200 transition-colors"
                                >
                                    Manage secure files <span aria-hidden="true">&rarr;</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}