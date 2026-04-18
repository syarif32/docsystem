import { Link } from '@inertiajs/react';
import { PropsWithChildren } from 'react';

export default function Guest({ children }: PropsWithChildren) {
    return (
        <div className="flex min-h-screen flex-col items-center bg-slate-50 pt-6 sm:justify-center sm:pt-0">
            {/* Bagian Logo Custom (Bukan Laravel lagi) */}
            <div>
                <Link href="/" className="flex items-center gap-3 transition-transform hover:scale-105">
                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 shadow-lg shadow-blue-500/30">
                        <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                    </div>
                    <span className="text-2xl font-bold tracking-tight text-slate-900">
                        Diskominfo<span className="text-blue-600">DMS</span>
                    </span>
                </Link>
            </div>

            {/* Bagian Card / Kotak Form */}
            <div className="mt-8 w-full overflow-hidden bg-white px-6 py-8 shadow-xl shadow-slate-200/50 sm:max-w-md sm:rounded-2xl border border-slate-100">
                {children}
            </div>
        </div>
    );
}