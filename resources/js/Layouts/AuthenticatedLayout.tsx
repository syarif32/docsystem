import Dropdown from '@/Components/Dropdown';
import NotificationBell from '@/Components/NotificationBell';
import { Link, usePage } from '@inertiajs/react';
import { PropsWithChildren, ReactNode, useState, useEffect } from 'react';
import { PageProps } from '@/types';

// Helper component untuk link di Sidebar agar lebih rapi
const SidebarLink = ({ href, active, icon, children }: { href: string; active: boolean; icon: ReactNode; children: ReactNode }) => (
    <Link
        href={href}
        className={`group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
            active
                ? 'bg-blue-50 text-blue-700'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
        }`}
    >
        <span className={`mr-3 flex-shrink-0 transition-colors duration-200 ${active ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'}`}>
            {icon}
        </span>
        {children}
    </Link>
);

export default function Authenticated({
    header,
    children,
}: PropsWithChildren<{ header?: ReactNode }>) {
    const user = usePage<PageProps>().props.auth.user;
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    // Mencegah scroll pada body saat sidebar mobile terbuka
    useEffect(() => {
        if (isSidebarOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isSidebarOpen]);

    return (
        <div className="flex h-screen bg-slate-50 font-sans overflow-hidden">
            
            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div 
                    className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm transition-opacity lg:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Sidebar Asli */}
            <aside 
                className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 flex flex-col transition-transform duration-300 ease-in-out transform ${
                    isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
                } lg:translate-x-0 lg:static lg:inset-0`}
            >
                {/* Sidebar Header (Logo) */}
                <div className="flex items-center justify-center h-16 border-b border-slate-100 px-6 flex-shrink-0">
                    <Link href="/" className="flex items-center gap-3">
                        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-700 shadow-md">
                            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                        </div>
                        <span className="text-xl font-bold tracking-tight text-slate-900">
                            Stego<span className="text-blue-600">DMS</span>
                        </span>
                    </Link>
                </div>

                {/* Sidebar Navigation */}
                <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-thin scrollbar-thumb-slate-200">
                    
                    {/* Seksi Repository */}
                    <div>
                        <h3 className="px-3 text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Repository</h3>
                        <div className="space-y-1">
                            <SidebarLink href={route('home', undefined, false)} active={route().current('home')} icon={
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                            }>
                                Beranda
                            </SidebarLink>
                            <SidebarLink href={route('documents.index', undefined, false)} active={route().current('documents.index')} icon={
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                            }>
                                Dokumen
                            </SidebarLink>
                            <SidebarLink href={route('folders.index', undefined, false)} active={route().current('folders.index')} icon={
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" /></svg>
                            }>
                                Folder
                            </SidebarLink>
                            
                            {(user.role === 'admin' || user.role === 'owner') && (
                                <>
                                    <SidebarLink href={route('tags.index', undefined, false)} active={route().current('tags.index')} icon={
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" /></svg>
                                    }>
                                        Label (Tags)
                                    </SidebarLink>
                                    <SidebarLink href={route('categories.index', undefined, false)} active={route().current('categories.index')} icon={
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
                                    }>
                                        Kategori
                                    </SidebarLink>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Seksi Manajemen */}
                    {(user.role === 'admin' || user.role === 'owner') && (
                        <div>
                            <h3 className="px-3 text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Manajemen</h3>
                            <div className="space-y-1">
                                <SidebarLink href={route('users.roles', undefined, false)} active={route().current('users.roles')} icon={
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                                }>
                                    Peran Pengguna
                                </SidebarLink>
                            </div>
                        </div>
                    )}

                    {/* Seksi StegoLock */}
                    <div>
                        <h3 className="px-3 text-xs font-bold uppercase tracking-wider text-indigo-500 flex items-center gap-1 mb-2">
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                            StegoLock
                        </h3>
                        <div className="space-y-1">
                            <SidebarLink href={route('stego.index', undefined, false)} active={route().current('stego.index')} icon={
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                            }>
                                Dokumen Stego
                            </SidebarLink>
                            <SidebarLink href={route('stego.encode.form', undefined, false)} active={route().current('stego.encode.form')} icon={
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" /></svg>
                            }>
                                Enkripsi (Encode)
                            </SidebarLink>
                            <SidebarLink href={route('stego.decode.form', undefined, false)} active={route().current('stego.decode.form')} icon={
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" /></svg>
                            }>
                                Dekripsi (Decode)
                            </SidebarLink>
                            <SidebarLink href={route('stego.carriers', undefined, false)} active={route().current('stego.carriers')} icon={
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                            }>
                                Carrier Pool
                            </SidebarLink>
                            <SidebarLink href={route('stego.tokens', undefined, false)} active={route().current('stego.tokens')} icon={
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" /></svg>
                            }>
                                Token API
                            </SidebarLink>
                        </div>
                    </div>

                </div>
            </aside>

            {/* Area Utama (Konten Kanan) */}
            <div className="flex-1 flex flex-col min-w-0">
                
                {/* Topbar / Navbar Atas */}
                <header className="flex-shrink-0 h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-6 lg:px-8">
                    {/* Kiri: Tombol Hamburger untuk Mobile */}
                    <div className="flex items-center">
                        <button
                            onClick={() => setIsSidebarOpen(true)}
                            className="lg:hidden p-2 -ml-2 mr-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                        >
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                    </div>

                    {/* Kanan: Notifikasi & Profil */}
                    <div className="flex items-center gap-4">
                        <NotificationBell />
                        
                        <div className="h-6 w-px bg-slate-200 hidden sm:block"></div>

                        <div className="relative">
                            <Dropdown>
                                <Dropdown.Trigger>
                                    <button className="flex items-center gap-2 focus:outline-none group">
                                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold text-sm border border-blue-200 group-hover:bg-blue-200 transition-colors">
                                            {user.name.charAt(0).toUpperCase()}
                                        </div>
                                        <div className="hidden md:flex flex-col items-start text-left">
                                            <span className="text-sm font-semibold text-slate-700 group-hover:text-slate-900 leading-tight">
                                                {user.name}
                                            </span>
                                            {user.role && (
                                                <span className="text-xs font-medium text-slate-500 capitalize leading-tight">
                                                    {user.role}
                                                </span>
                                            )}
                                        </div>
                                        <svg className="w-4 h-4 text-slate-400 group-hover:text-slate-600 hidden sm:block" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </button>
                                </Dropdown.Trigger>

                                <Dropdown.Content>
                                    <div className="px-4 py-3 border-b border-slate-100 block md:hidden">
                                        <p className="text-sm font-medium text-slate-900">{user.name}</p>
                                        <p className="text-xs text-slate-500 truncate">{user.email}</p>
                                    </div>
                                    <Dropdown.Link href={route('profile.edit', undefined, false)}>Pengaturan Profil</Dropdown.Link>
                                    <Dropdown.Link href={route('stego.tokens', undefined, false)}>Manajemen API</Dropdown.Link>
                                    <div className="border-t border-slate-100"></div>
                                    <Dropdown.Link 
                                        href={route('logout', undefined, false)} 
                                        method="post" 
                                        as="button"
                                        className="text-red-600 hover:bg-red-50 hover:text-red-700"
                                    >
                                        Keluar Sistem
                                    </Dropdown.Link>
                                </Dropdown.Content>
                            </Dropdown>
                        </div>
                    </div>
                </header>

                {/* Header Halaman (opsional) */}
                {header && (
                    <div className="bg-white border-b border-slate-200 shadow-sm flex-shrink-0">
                        <div className="px-4 py-5 sm:px-6 lg:px-8">
                            {header}
                        </div>
                    </div>
                )}

                {/* Konten Halaman (Scrollable) */}
                <main className="flex-1 overflow-y-auto bg-slate-50">
                    {children}
                </main>
            </div>
        </div>
    );
}