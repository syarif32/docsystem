import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';

export default function Home({ auth }: PageProps) {
    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold leading-tight text-slate-800">
                        Dashboard Utama
                    </h2>
                    <span className="text-sm font-medium text-slate-500 bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm">
                        Halo, <span className="text-blue-600 font-semibold">{auth.user.name}</span>
                    </span>
                </div>
            }
        >
            <Head title="Dashboard - StegoDMS" />

            <div className="py-12 bg-slate-50 min-h-screen">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    
                    {/* Welcome Banner */}
                    <div className="mb-8 p-6 bg-white rounded-2xl border border-blue-100 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-l-4 border-l-blue-500">
                        <div>
                            <h3 className="text-lg font-bold text-slate-800">Ringkasan Modul StegoDMS</h3>
                            <p className="text-sm text-slate-500 mt-1">Pilih modul di bawah ini untuk mengelola akses, dokumen, atau proyek korporat Anda.</p>
                        </div>
                    </div>

                    {/* Grid Modules */}
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        
                        {/* Contacts Module */}
                        <Link
                            href={route('contacts.index')}
                            className="group block h-full"
                        >
                            <div className="flex flex-col h-full p-8 bg-white rounded-2xl border border-slate-200 shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 hover:border-blue-300 hover:-translate-y-1">
                                <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white">
                                    <svg
                                        className="h-8 w-8"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                    </svg>
                                </div>
                                <h5 className="mb-2 text-xl font-bold text-slate-800 transition-colors group-hover:text-blue-600">
                                    Manajemen Kontak
                                </h5>
                                <p className="text-sm text-slate-500 leading-relaxed">
                                    Kelola daftar kontak, relasi, dan hak akses pengguna di dalam ekosistem sistem.
                                </p>
                            </div>
                        </Link>

                        {/* Documents Module */}
                        <Link
                            href={route('documents.index')}
                            className="group block h-full"
                        >
                            <div className="flex flex-col h-full p-8 bg-white rounded-2xl border border-slate-200 shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 hover:border-blue-300 hover:-translate-y-1">
                                <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white">
                                    <svg
                                        className="h-8 w-8"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                </div>
                                <h5 className="mb-2 text-xl font-bold text-slate-800 transition-colors group-hover:text-blue-600">
                                    Pusat Dokumen
                                </h5>
                                <p className="text-sm text-slate-500 leading-relaxed">
                                    Akses, unggah, dan enskripsi arsip dokumen rahasia Anda secara aman di dalam *Cloud*.
                                </p>
                            </div>
                        </Link>

                        {/* Projects Module */}
                        <Link
                            href={route('projects.index')}
                            className="group block h-full"
                        >
                            <div className="flex flex-col h-full p-8 bg-white rounded-2xl border border-slate-200 shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 hover:border-blue-300 hover:-translate-y-1">
                                <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white">
                                    <svg
                                        className="h-8 w-8"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                    </svg>
                                </div>
                                <h5 className="mb-2 text-xl font-bold text-slate-800 transition-colors group-hover:text-blue-600">
                                    Ruang Proyek
                                </h5>
                                <p className="text-sm text-slate-500 leading-relaxed">
                                    Pantau direktori proyek, klasifikasikan tugas, dan atur folder *Carrier* terenkripsi.
                                </p>
                            </div>
                        </Link>
                        
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}