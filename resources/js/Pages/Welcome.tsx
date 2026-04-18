import { PageProps } from '@/types';
import { Head, Link } from '@inertiajs/react';

export default function Welcome({ auth }: PageProps) {
    return (
        <>
            <Head title="Enterprise DMS | Secure Document Management" />
            
            <div className="relative min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 overflow-hidden font-sans selection:bg-blue-600 selection:text-white">
                
                {/* Efek Percikan Biru (Ambient Glow) */}
                <div className="absolute top-0 left-1/2 w-full -translate-x-1/2 pointer-events-none">
                    <div className="absolute -top-[300px] left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-blue-600/20 blur-[120px] rounded-[100%] opacity-80 dark:bg-blue-600/10"></div>
                </div>
                <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-indigo-600/10 blur-[100px] rounded-full opacity-60 pointer-events-none dark:bg-indigo-600/10"></div>

                {/* Navbar */}
                <header className="relative z-10 container mx-auto px-6 py-6 lg:px-8 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 shadow-lg shadow-blue-500/30">
                            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                        </div>
                        <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                            Stego<span className="text-blue-600 dark:text-blue-500">DMS</span>
                        </span>
                    </div>

                    <nav className="flex gap-4 items-center">
                        {auth.user ? (
                            <Link
                                href={route('dashboard')}
                                className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-all shadow-md shadow-blue-500/20 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
                            >
                                Akses Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href={route('login')}
                                    className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors dark:text-slate-300 dark:hover:text-blue-400"
                                >
                                    Masuk Portal
                                </Link>
                                <Link
                                    href={route('register')}
                                    className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-all shadow-md shadow-blue-500/20 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
                                >
                                    Daftar Akses
                                </Link>
                            </>
                        )}
                    </nav>
                </header>

                {/* Main Hero Section */}
                <main className="relative z-10 flex flex-col items-center justify-center pt-24 pb-20 text-center px-4 sm:px-6 lg:px-8">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200/60 text-blue-700 text-xs font-semibold uppercase tracking-widest mb-8 dark:bg-blue-900/30 dark:border-blue-700/50 dark:text-blue-300">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
                        </span>
                        Sistem Terenkripsi Aktif
                    </div>
                    
                    <h1 className="max-w-4xl text-5xl font-extrabold tracking-tight text-slate-900 sm:text-6xl lg:text-7xl dark:text-white">
                        Manajemen Dokumen <br className="hidden sm:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">
                            Skala Global
                        </span>
                    </h1>
                    
                    <p className="mt-6 max-w-2xl text-lg text-slate-600 leading-relaxed dark:text-slate-400">
                        Platform penyimpanan, kolaborasi, dan perlindungan aset digital korporat dengan tingkat keamanan militer. Dilengkapi dengan StegoLock Encryption dan Backblaze Cloud Network.
                    </p>

                    <div className="mt-10 flex flex-col sm:flex-row gap-4">
                        {auth.user ? (
                            <Link href={route('dashboard')} className="px-8 py-4 text-sm font-bold uppercase tracking-widest text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/30">
                                Buka Ruang Kerja
                            </Link>
                        ) : (
                            <Link href={route('login')} className="px-8 py-4 text-sm font-bold uppercase tracking-widest text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/30 flex items-center justify-center gap-2">
                                Otentikasi Admin
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </Link>
                        )}
                    </div>
                </main>

                {/* Features Grid based on your actual system (StegoLock, Carrier Pool, B2) */}
                <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-24">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        
                        {/* Feature 1 */}
                        <div className="p-8 rounded-2xl bg-white border border-slate-200/60 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300 dark:bg-slate-900/50 dark:border-slate-800 dark:hover:border-blue-800/50">
                            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6 dark:bg-blue-900/20">
                                <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">StegoLock Security</h3>
                            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                                Dokumen dienkripsi dan disembunyikan menggunakan algoritma Steganography mutakhir. Data sensitif aman dari akses tidak sah.
                            </p>
                        </div>

                        {/* Feature 2 */}
                        <div className="p-8 rounded-2xl bg-white border border-slate-200/60 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300 dark:bg-slate-900/50 dark:border-slate-800 dark:hover:border-blue-800/50">
                            <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mb-6 dark:bg-indigo-900/20">
                                <svg className="w-6 h-6 text-indigo-600 dark:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Cloud Persistence</h3>
                            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                                Terintegrasi langsung dengan jaringan penyimpanan Backblaze B2 & Cloudflare R2 untuk redundansi dan ketersediaan data 99.9%.
                            </p>
                        </div>

                        {/* Feature 3 */}
                        <div className="p-8 rounded-2xl bg-white border border-slate-200/60 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300 dark:bg-slate-900/50 dark:border-slate-800 dark:hover:border-blue-800/50">
                            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6 dark:bg-blue-900/20">
                                <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Role-Based Access</h3>
                            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                                Kolaborasi aman dengan kontrol hak akses yang granular. Bagikan dokumen, minta file, dan pantau aktivitas pengguna secara *real-time*.
                            </p>
                        </div>

                    </div>
                </div>

                {/* Footer Minimalis */}
                <footer className="relative z-10 border-t border-slate-200/60 dark:border-slate-800 py-8 text-center text-sm font-medium text-slate-500 dark:text-slate-400">
                    &copy; {new Date().getFullYear()} Global Enterprise Document Management System. All rights reserved.
                </footer>
            </div>
        </>
    );
}