import { Head, router, usePage } from '@inertiajs/react';
import { useRef } from 'react';

export default function TwoFactorChallenge() {
    const { errors } = usePage().props;

    return (
        <>
            <Head title="Two-factor authentication" />

            <div className="flex min-h-screen items-center justify-center bg-bookshelf px-4">
                <div className="w-full max-w-md space-y-6 rounded-2xl bg-card p-8 shadow-lg">
                    <div className="text-center">
                        <h1 className="font-serif text-2xl font-bold text-foreground">Two-Factor Authentication</h1>
                        <p className="mt-2 text-sm text-muted-foreground">
                            Fitur 2FA tidak diaktifkan untuk aplikasi ini.
                        </p>
                    </div>

                    <div className="text-center">
                        <a href="/home" className="text-primary hover:underline">
                            Kembali ke Beranda
                        </a>
                    </div>
                </div>
            </div>
        </>
    );
}

TwoFactorChallenge.layout = {
    title: 'Two-Factor Authentication',
    description: 'Two-factor authentication page',
};