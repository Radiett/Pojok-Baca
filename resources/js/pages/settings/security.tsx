import { Head } from '@inertiajs/react';
import { Shield, Lock, KeyRound } from 'lucide-react';

export default function Security() {
    return (
        <>
            <Head title="Security settings" />

            <div className="space-y-6">
                {/* Password Update Section */}
                <div className="rounded-xl bg-card p-6 shadow-sm">
                    <div className="mb-4 flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                            <Lock className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                            <h2 className="font-serif text-lg font-semibold text-foreground">Update Password</h2>
                            <p className="text-sm text-muted-foreground">Pastikan akun menggunakan password yang kuat</p>
                        </div>
                    </div>
                    <p className="text-sm text-muted-foreground">
                        Untuk mengupdate password, silakan logout dan gunakan fitur "Lupa Password" pada halaman login.
                    </p>
                </div>

                {/* Two Factor Section - Disabled */}
                <div className="rounded-xl bg-card p-6 shadow-sm">
                    <div className="mb-4 flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                            <Shield className="h-5 w-5 text-secondary-foreground" />
                        </div>
                        <div>
                            <h2 className="font-serif text-lg font-semibold text-foreground">Two-Factor Authentication</h2>
                            <p className="text-sm text-muted-foreground">Fitur ini tidak tersedia</p>
                        </div>
                    </div>
                    <p className="text-sm text-muted-foreground">
                        Two-factor authentication saat ini tidak diaktifkan untuk aplikasi ini.
                    </p>
                </div>
            </div>
        </>
    );
}

Security.layout = {
    breadcrumbs: [
        { title: 'Settings', href: '/settings' },
        { title: 'Security', href: '/settings/security' },
    ],
};