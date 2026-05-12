import { Form, Head, usePage } from '@inertiajs/react';
import { useRef } from 'react';
import DeleteUser from '@/components/delete-user';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

export default function Profile({
    mustVerifyEmail = false,
    status,
}: {
    mustVerifyEmail?: boolean;
    status?: string;
}) {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Profile settings" />

            <div className="space-y-6">
                <Heading
                    variant="small"
                    title="Profile information"
                    description="Update your name and email address"
                />

                <form className="space-y-6">
                    <div className="grid gap-2">
                        <Label htmlFor="name">Name</Label>
                        <Input
                            id="name"
                            className="mt-1 block w-full"
                            defaultValue={auth.user?.name}
                            name="name"
                            required
                            autoComplete="name"
                            placeholder="Full name"
                        />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="email">Email address</Label>
                        <Input
                            id="email"
                            type="email"
                            className="mt-1 block w-full"
                            defaultValue={auth.user?.email}
                            name="email"
                            required
                            autoComplete="email"
                            placeholder="Email address"
                        />
                        <p className="text-xs text-muted-foreground">
                            Email verification tidak diaktifkan untuk aplikasi ini.
                        </p>
                    </div>

                    {status === 'verification-link-sent' && (
                        <div className="rounded-lg bg-green-50 p-3 text-sm text-green-600">
                            Link verifikasi baru telah dikirim ke email kamu.
                        </div>
                    )}

                    <div className="flex items-center gap-4">
                        <Button type="button" disabled>
                            Save
                        </Button>
                    </div>
                </form>
            </div>

            <DeleteUser />
        </>
    );
}

Profile.layout = {
    breadcrumbs: [
        { title: 'Settings', href: '/settings' },
        { title: 'Profile', href: '/settings/profile' },
    ],
};