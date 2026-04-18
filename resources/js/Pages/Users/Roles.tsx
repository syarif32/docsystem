import { useState, useEffect } from 'react';
import { usePage, Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import RolePermissions from '@/Components/RolePermissions';
import PrimaryButton from '@/Components/PrimaryButton';
import DangerButton from '@/Components/DangerButton';
import { PageProps as BasePageProps } from '@/types';

interface User {
    id: number;
    name: string;
    email: string;
    username: string;
    role: string;
    created_at: string;
}

type PageProps = BasePageProps;

export default function Roles() {
    const { auth } = usePage<PageProps>().props;
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [editingUserId, setEditingUserId] = useState<number | null>(null);
    const [newRole, setNewRole] = useState<string>('');
    const [showPermissions, setShowPermissions] = useState<string | null>(null);
    const [roles, setRoles] = useState<string[]>([]);

    const isAdminOrOwner = auth.user.role === 'admin' || auth.user.role === 'owner';

    useEffect(() => {
        const fetchUsersAndRoles = async () => {
            try {
                setLoading(true);
                setError(null);

                const [usersResponse, rolesResponse] = await Promise.all([
                    window.axios.get('/api/users'),
                    window.axios.get('/api/roles'),
                ]);

                const usersData = usersResponse.data;
                const rolesData = rolesResponse.data;

                setUsers(usersData);
                setRoles(rolesData);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to fetch data');
            } finally {
                setLoading(false);
            }
        };

        fetchUsersAndRoles();
    }, []);

    const handleUpdateRole = async (userId: number) => {
        try {
            const response = await window.axios.put(`/api/users/${userId}/role`, {
                role: newRole,
            });

            const updatedUser = response.data;

            setUsers(users.map(user =>
                user.id === userId ? { ...user, role: updatedUser.user.role } : user
            ));

            setEditingUserId(null);
            setNewRole('');
        } catch (err: any) {
            setError(err.response?.data?.message || err.message || 'Failed to update role');
        }
    };

    const handleCancelEdit = () => {
        setEditingUserId(null);
        setNewRole('');
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    // Fungsi pembantu untuk merender konten utama agar Sidebar selalu tampil
    const renderContent = () => {
        if (!isAdminOrOwner) {
            return (
                <div className="bg-white rounded-2xl shadow-sm border border-red-100 p-8 text-center max-w-2xl mx-auto mt-10">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-50 mb-4">
                        <svg className="w-8 h-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-bold text-slate-800 mb-2">Akses Ditolak</h2>
                    <p className="text-slate-500 leading-relaxed">
                        Anda tidak memiliki izin untuk mengakses halaman ini. Manajemen peran hanya tersedia untuk administrator dan pemilik sistem.
                    </p>
                </div>
            );
        }

        if (loading) {
            return (
                <div className="flex flex-col items-center justify-center py-24">
                    <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mb-4"></div>
                    <span className="text-slate-500 font-medium animate-pulse">Memuat data pengguna...</span>
                </div>
            );
        }

        if (error) {
            return (
                <div className="bg-red-50 border-l-4 border-red-500 rounded-r-lg p-5 mt-6 flex items-start">
                    <svg className="w-5 h-5 text-red-600 mr-3 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                        <h3 className="text-sm font-bold text-red-800">Gagal Memuat Data</h3>
                        <p className="text-sm text-red-700 mt-1">{error}</p>
                    </div>
                </div>
            );
        }

        return (
            <div className="space-y-6">
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                    
                    {/* Header Panel */}
                    <div className="px-6 py-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <h2 className="text-lg font-bold text-slate-800">Daftar Pengguna & Otorisasi</h2>
                            <p className="text-sm text-slate-500 mt-1">
                                Kelola peran dan hak akses pengguna di dalam ekosistem StegoDMS.
                            </p>
                        </div>
                    </div>

                    <div className="p-6">
                        {/* Tab Filter/Permissions */}
                        <div className="mb-6">
                            <h3 className="text-sm font-semibold text-slate-700 mb-3 uppercase tracking-wider">Lihat Hak Akses Peran:</h3>
                            <div className="flex flex-wrap items-center gap-2">
                                {roles.map(role => (
                                    <button
                                        key={role}
                                        onClick={() => setShowPermissions(showPermissions === role ? null : role)}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 border ${
                                            showPermissions === role 
                                                ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20' 
                                                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:border-blue-300'
                                        }`}
                                    >
                                        {role.charAt(0).toUpperCase() + role.slice(1)}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Permissions Details Panel */}
                        {showPermissions && (
                            <div className="mb-8 bg-slate-50 rounded-xl p-5 border border-slate-200 relative animate-in fade-in slide-in-from-top-2">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-md font-bold text-slate-800 flex items-center gap-2">
                                        <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                                        Hak Akses: <span className="capitalize text-blue-600">{showPermissions}</span>
                                    </h3>
                                    <button
                                        onClick={() => setShowPermissions(null)}
                                        className="text-slate-400 hover:text-slate-600 bg-white rounded-full p-1 border border-slate-200 shadow-sm"
                                        title="Tutup Panel"
                                    >
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                                    </button>
                                </div>
                                <RolePermissions role={showPermissions} />
                            </div>
                        )}

                        {/* Users Table */}
                        <div className="overflow-hidden border border-slate-200 rounded-xl">
                            <table className="min-w-full divide-y divide-slate-200">
                                <thead className="bg-slate-50">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Identitas Pengguna</th>
                                        <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Tingkat Akses (Role)</th>
                                        <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Terdaftar Sejak</th>
                                        <th className="px-6 py-4 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Tindakan</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-slate-100">
                                    {users.map(user => (
                                        <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <div className="flex-shrink-0 h-10 w-10">
                                                        <div className="h-10 w-10 rounded-full bg-blue-100 border border-blue-200 flex items-center justify-center">
                                                            <span className="text-blue-700 font-bold text-sm">
                                                                {user.name.charAt(0).toUpperCase()}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="ml-4">
                                                        <div className="text-sm font-bold text-slate-800">
                                                            {user.name}
                                                        </div>
                                                        <div className="text-xs text-slate-500">
                                                            {user.email}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                {editingUserId === user.id ? (
                                                    <div className="flex items-center space-x-2">
                                                        <select
                                                            value={newRole}
                                                            onChange={(e) => setNewRole(e.target.value)}
                                                            className="border border-slate-300 rounded-lg shadow-sm py-2 px-3 text-sm focus:ring-blue-500 focus:border-blue-500"
                                                        >
                                                            <option value="" disabled>Pilih Peran...</option>
                                                            {roles.map(role => (
                                                                <option key={role} value={role}>
                                                                    {role.charAt(0).toUpperCase() + role.slice(1)}
                                                                </option>
                                                            ))}
                                                        </select>
                                                        <PrimaryButton
                                                            onClick={() => handleUpdateRole(user.id)}
                                                            disabled={!newRole}
                                                            className="py-2 px-3"
                                                        >
                                                            Simpan
                                                        </PrimaryButton>
                                                        <button 
                                                            onClick={handleCancelEdit}
                                                            className="px-3 py-2 text-sm font-medium text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
                                                        >
                                                            Batal
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold capitalize border ${
                                                        user.role === 'admin' || user.role === 'owner' 
                                                            ? 'bg-blue-50 text-blue-700 border-blue-200' 
                                                            : 'bg-slate-100 text-slate-700 border-slate-200'
                                                    }`}>
                                                        {user.role}
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                                {formatDate(user.created_at)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                {editingUserId === user.id ? null : (
                                                    <button
                                                        onClick={() => {
                                                            setEditingUserId(user.id);
                                                            setNewRole(user.role);
                                                        }}
                                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                                                    >
                                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                                                        Ubah Peran
                                                    </button>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-bold leading-tight text-slate-800">
                    Manajemen Peran
                </h2>
            }
        >
            <Head title="Manajemen Peran - StegoDMS" />
            
            <div className="py-8">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    {renderContent()}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}