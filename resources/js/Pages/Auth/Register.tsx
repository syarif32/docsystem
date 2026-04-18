import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Daftar Akun Baru" />

            {/* Header Section */}
            <div className="mb-8 text-center sm:text-left">
                <h1 className="text-2xl font-semibold tracking-tight text-slate-800 sm:text-3xl">
                    Daftar Akses Portal
                </h1>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                    Lengkapi formulir di bawah ini untuk membuat akun baru pada sistem manajemen dokumen.
                </p>
            </div>

            <form onSubmit={submit} className="space-y-5">
                
                {/* Name Field */}
                <div>
                    <InputLabel 
                        htmlFor="name" 
                        value="Nama Lengkap" 
                        className="text-sm font-medium text-slate-700" 
                    />
                    <div className="mt-1.5 relative">
                        <TextInput
                            id="name"
                            name="name"
                            value={data.name}
                            className="block w-full rounded-lg border-slate-300 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:ring-blue-500 sm:text-sm transition-colors duration-200"
                            autoComplete="name"
                            isFocused={true}
                            placeholder="Contoh: Budi Santoso"
                            onChange={(e) => setData('name', e.target.value)}
                            required
                        />
                    </div>
                    <InputError message={errors.name} className="mt-2 text-sm" />
                </div>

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
                            placeholder="nama@perusahaan.com"
                            onChange={(e) => setData('email', e.target.value)}
                            required
                        />
                    </div>
                    <InputError message={errors.email} className="mt-2 text-sm" />
                </div>

                {/* Password Field */}
                <div>
                    <InputLabel 
                        htmlFor="password" 
                        value="Kata Sandi" 
                        className="text-sm font-medium text-slate-700" 
                    />
                    <div className="mt-1.5 relative">
                        <TextInput
                            id="password"
                            type="password"
                            name="password"
                            value={data.password}
                            className="block w-full rounded-lg border-slate-300 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:ring-blue-500 sm:text-sm transition-colors duration-200"
                            autoComplete="new-password"
                            placeholder="Minimal 8 karakter"
                            onChange={(e) => setData('password', e.target.value)}
                            required
                        />
                    </div>
                    <InputError message={errors.password} className="mt-2 text-sm" />
                </div>

                {/* Confirm Password Field */}
                <div>
                    <InputLabel
                        htmlFor="password_confirmation"
                        value="Konfirmasi Kata Sandi"
                        className="text-sm font-medium text-slate-700"
                    />
                    <div className="mt-1.5 relative">
                        <TextInput
                            id="password_confirmation"
                            type="password"
                            name="password_confirmation"
                            value={data.password_confirmation}
                            className="block w-full rounded-lg border-slate-300 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:ring-blue-500 sm:text-sm transition-colors duration-200"
                            autoComplete="new-password"
                            placeholder="Ulangi kata sandi"
                            onChange={(e) => setData('password_confirmation', e.target.value)}
                            required
                        />
                    </div>
                    <InputError message={errors.password_confirmation} className="mt-2 text-sm" />
                </div>

                {/* Action Buttons & Links */}
                <div className="pt-4 space-y-4">
                    <PrimaryButton 
                        className="w-full flex justify-center py-2.5 px-4 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 active:bg-blue-800 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed" 
                        disabled={processing}
                    >
                        {processing ? 'Memproses...' : 'Daftar Akun'}
                    </PrimaryButton>

                    <div className="text-center">
                        <span className="text-sm text-slate-600">Sudah memiliki akun? </span>
                        <Link
                            href={route('login')}
                            className="text-sm font-medium text-blue-600 hover:text-blue-500 transition-colors"
                        >
                            Masuk di sini
                        </Link>
                    </div>
                </div>
            </form>

            {/* Footer Minimalis */}
            <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                <p className="text-xs text-slate-400">
                    Sistem Manajemen Dokumen. &copy; {new Date().getFullYear()} Global Enterprise System.
                </p>
            </div>
        </GuestLayout>
    );
}