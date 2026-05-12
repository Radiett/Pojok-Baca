import { Form, Head, usePage } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { login, register } from '@/routes';
import { BookOpen, Sparkles } from 'lucide-react';

type Props = {
    status?: string;
    canResetPassword: boolean;
    canRegister: boolean;
};

export default function Login({ status, canResetPassword, canRegister }: Props) {
    const page = usePage();
    const { auth } = page.props;

    return (
        <>
            <Head title="Masuk" />

            {/* Full Background */}
            <div className="min-h-screen bg-[#FDF8F3] flex items-center justify-center p-4 sm:p-6 md:p-8">

                {/* Centered Card */}
                <div className="w-full max-w-md sm:max-w-lg">

                    {/* Logo + Brand */}
                    <div className="mb-8 flex flex-col items-center text-center">
                        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#8B4513] shadow-lg">
                            <BookOpen className="h-8 w-8 text-white" />
                        </div>
                        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C1810]">
                            Pojok Baca
                        </h1>
                        <p className="mt-1 text-sm text-[#8B7355]">
                            Perpustakaan digitalmu
                        </p>
                    </div>

                    {/* Main Card */}
                    <div className="rounded-2xl border border-[#E8DDD0] bg-white p-6 sm:p-8 shadow-xl shadow-[#8B4513]/5">

                        {/* Header */}
                        <div className="mb-6">
                            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C1810]">
                                Masuk
                            </h2>
                            <p className="mt-1 text-sm text-[#8B7355]">
                                {canRegister ? (
                                    <>
                                        Belum punya akun?{' '}
                                        <Link href="/register" className="font-semibold text-[#8B4513] hover:underline">
                                            Daftar dulu
                                        </Link>
                                    </>
                                ) : (
                                    'Masuk ke akunmu'
                                )}
                            </p>
                        </div>

                        {/* Form */}
                        <Form
                            action={login().url}
                            method="post"
                            resetOnSuccess={['password']}
                            disableWhileProcessing
                        >
                            {({ processing, errors }) => (
                                <div className="space-y-5">

                                    {/* Email Field */}
                                    <div>
                                        <Label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-[#2C1810]">
                                            Email
                                        </Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            name="email"
                                            required
                                            autoFocus
                                            autoComplete="email"
                                            placeholder="nama@email.com"
                                            className="h-12 w-full rounded-xl border border-[#E8DDD0] bg-[#FDF8F3] px-4 text-[#2C1810] placeholder:text-[#8B7355]/50 focus:border-[#8B4513] focus:ring-2 focus:ring-[#8B4513]/20 focus:outline-none"
                                        />
                                        <InputError message={errors.email} />
                                    </div>

                                    {/* Password Field */}
                                    <div>
                                        <div className="mb-1.5 flex items-center justify-between">
                                            <Label htmlFor="password" className="text-sm font-semibold text-[#2C1810]">
                                                Password
                                            </Label>
                                            {canResetPassword && (
                                                <Link
                                                    href="/forgot-password"
                                                    className="text-xs font-medium text-[#8B4513] hover:underline"
                                                >
                                                    Lupa password?
                                                </Link>
                                            )}
                                        </div>
                                        <PasswordInput
                                            id="password"
                                            name="password"
                                            required
                                            autoComplete="current-password"
                                            placeholder="Masukkan password"
                                            className="w-full"
                                        />
                                        <InputError message={errors.password} />
                                    </div>

                                    {/* Remember Checkbox */}
                                    <div className="flex items-center gap-2">
                                        <Checkbox id="remember" name="remember" />
                                        <Label htmlFor="remember" className="text-sm text-[#8B7355] cursor-pointer">
                                            Ingat saya
                                        </Label>
                                    </div>

                                    {/* Submit Button */}
                                    <Button
                                        type="submit"
                                        className="h-12 w-full rounded-xl bg-[#8B4513] text-base font-bold text-white shadow-md transition-all hover:bg-[#6B3410] hover:shadow-lg focus:ring-2 focus:ring-[#8B4513]/50 disabled:opacity-60"
                                        disabled={processing}
                                    >
                                        {processing ? (
                                            <Spinner className="mr-2" />
                                        ) : null}
                                        Masuk
                                    </Button>
                                </div>
                            )}
                        </Form>

                        {/* Status Message */}
                        {status && (
                            <div className="mt-4 rounded-xl bg-green-50 p-4 text-center text-sm text-green-700">
                                {status}
                            </div>
                        )}
                    </div>

                    {/* Back Link */}
                    <div className="mt-6 text-center">
                        <Link href="/" className="text-sm text-[#8B7355] hover:text-[#8B4513] transition-colors">
                            ← Kembali ke beranda
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}

Login.layout = {
    title: 'Masuk ke Pojok Baca',
    description: 'Masuk ke perpustakaan digitalmu',
};