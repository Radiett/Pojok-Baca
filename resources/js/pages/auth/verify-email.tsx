import { Head, Link, router } from '@inertiajs/react';
import { logout } from '@/routes';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';

export default function VerifyEmail({ status }: { status?: string }) {
    const handleResendVerification = () => {
        router.post('/email/verification-notification');
    };

    const handleLogout = () => {
        router.post(logout());
    };

    return (
        <>
            <Head title="Email verification" />

            <div className="flex min-h-screen items-center justify-center bg-bookshelf px-4">
                <div className="w-full max-w-md space-y-6 rounded-2xl bg-card p-8 shadow-lg">
                    <div className="text-center">
                        <h1 className="font-serif text-2xl font-bold text-foreground">Verifikasi Email</h1>
                        <p className="mt-2 text-sm text-muted-foreground">
                            Kami telah mengirim link v  erifikasi ke email kamu.
                        </p>    
                    </div>

                    {status === 'verification-link-sent' && (
                        <div className="rounded-xl bg-green-50 p-4 text-center text-sm text-green-600">
                            Link verifikasi baru telah dikirim ke email kamu.
                        </div>
                    )}

                    <div className="space-y-4">
                        <Button onClick={handleResendVerification} className="w-full">
                            Kirim Ulang Link Verifikasi
                        </Button>

                        <Button onClick={handleLogout} variant="secondary" className="w-full">
                            Keluar
                        </Button>
                    </div>
                </div>
            </div>
        </>
    );
}

VerifyEmail.layout = {
    title: 'Verifikasi Email',
    description: 'Verifikasi alamat email kamu',
};