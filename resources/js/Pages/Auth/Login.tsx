import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

export default function Login({
    status,
    canResetPassword,
}: {
    status?: string;
    canResetPassword: boolean;
}) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false as boolean,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Masuk ke Sistem" />

            {/* Header Section */}
            <div className="mb-8 text-center sm:text-left">
                <h1 className="text-2xl font-semibold tracking-tight text-slate-800 sm:text-3xl">
                    Masuk ke Portal
                </h1>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                    Silakan masukkan email dan kata sandi Anda untuk mengakses sistem manajemen dokumen.
                </p>
            </div>

            {/* Status Message */}
            {status && (
                <div className="mb-6 p-4 rounded-md border border-blue-200 bg-blue-50 text-sm font-medium text-blue-700">
                    {status}
                </div>
            )}

            <form onSubmit={submit} className="space-y-5">
                
                {/* Email Field */}
                <div>
                    <InputLabel 
                        htmlFor="email" 
                        value="Email Korporat" 
                        className="text-sm font-medium text-slate-700" 
                    />
                    <div className="mt-1.5 relative">
                        <TextInput
                            id="email"
                            type="email"
                            name="email"
                            value={data.email}
                            className="block w-full rounded-lg border-slate-300 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:ring-blue-500 sm:text-sm transition-colors duration-200"
                            autoComplete="username"
                            isFocused={true}
                            placeholder="nama@perusahaan.com"
                            onChange={(e) => setData('email', e.target.value)}
                        />
                    </div>
                    <InputError message={errors.email} className="mt-2 text-sm" />
                </div>

                {/* Password Field */}
                <div>
                    <div className="flex items-center justify-between">
                        <InputLabel 
                            htmlFor="password" 
                            value="Kata Sandi" 
                            className="text-sm font-medium text-slate-700" 
                        />
                        {canResetPassword && (
                            <Link
                                href={route('password.request')}
                                className="text-sm font-medium text-blue-600 hover:text-blue-500 transition-colors"
                            >
                                Lupa kata sandi?
                            </Link>
                        )}
                    </div>
                    <div className="mt-1.5 relative">
                        <TextInput
                            id="password"
                            type="password"
                            name="password"
                            value={data.password}
                            className="block w-full rounded-lg border-slate-300 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:ring-blue-500 sm:text-sm transition-colors duration-200"
                            autoComplete="current-password"
                            placeholder="••••••••"
                            onChange={(e) => setData('password', e.target.value)}
                        />
                    </div>
                    <InputError message={errors.password} className="mt-2 text-sm" />
                </div>

                {/* Remember Me */}
                <div className="flex items-center pt-1">
                    <label className="flex items-center cursor-pointer group">
                        <Checkbox
                            name="remember"
                            className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 transition-colors"
                            checked={data.remember}
                            onChange={(e) =>
                                setData(
                                    'remember',
                                    (e.target.checked || false) as false,
                                )
                            }
                        />
                        <span className="ms-2.5 text-sm text-slate-600 group-hover:text-slate-800 transition-colors">
                            Ingat saya di perangkat ini
                        </span>
                    </label>
                </div>

                {/* Submit Button */}
               {/* Action Buttons & Links */}
                <div className="pt-4 space-y-4">
                    <PrimaryButton 
                        className="w-full flex justify-center py-2.5 px-4 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 active:bg-blue-800 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed" 
                        disabled={processing}
                    >
                        {processing ? 'Memproses...' : 'Masuk Dashboard'}
                    </PrimaryButton>

                    {/* Tautan ke halaman Register */}
                    <div className="text-center">
                        <span className="text-sm text-slate-600">Belum memiliki akun? </span>
                        <Link
                            href={route('register')}
                            className="text-sm font-medium text-blue-600 hover:text-blue-500 transition-colors"
                        >
                            Daftar di sini
                        </Link>
                    </div>
                </div>
            </form>

            {/* Footer Minimalis */}
            <div className="mt-8 pt-6 text-center">
                <p className="text-xs text-slate-400">
                    Sistem Manajemen Dokumen. &copy; {new Date().getFullYear()} Global Enterprise System.
                </p>
            </div>
        </GuestLayout>
    );
}