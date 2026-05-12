import { Form, Head, usePage } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { register } from '@/routes';
import { BookOpen, BookMarked, BookmarkCheck } from 'lucide-react';

export default function Register() {
    const page = usePage();
    const { auth } = page.props;

    return (
        <>
            <Head title="Daftar" />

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
                            Bergabung dengan kami hari ini
                        </p>
                    </div>

                    {/* Main Card */}
                    <div className="rounded-2xl border border-[#E8DDD0] bg-white p-6 sm:p-8 shadow-xl shadow-[#8B4513]/5">

                        {/* Header */}
                        <div className="mb-6">
                            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C1810]">
                                Buat Akun
                            </h2>
                            <p className="mt-1 text-sm text-[#8B7355]">
                                Sudah punya akun?{' '}
                                <Link href="/login" className="font-semibold text-[#8B4513] hover:underline">
                                    Masuk di sini
                                </Link>
                            </p>
                        </div>

                        {/* Feature List */}
                        <div className="mb-6 grid grid-cols-1 gap-2 sm:grid-cols-3">
                            <div className="flex items-center gap-2 rounded-lg bg-[#FDF8F3] p-3 text-xs text-[#5C4033]">
                                <BookMarked className="h-4 w-4 shrink-0 text-[#8B4513]" />
                                <span>Cari buku favorit</span>
                            </div>
                            <div className="flex items-center gap-2 rounded-lg bg-[#FDF8F3] p-3 text-xs text-[#5C4033]">
                                <BookmarkCheck className="h-4 w-4 shrink-0 text-[#8B4513]" />
                                <span>Simpan favorit</span>
                            </div>
                            <div className="flex items-center gap-2 rounded-lg bg-[#FDF8F3] p-3 text-xs text-[#5C4033]">
                                <BookOpen className="h-4 w-4 shrink-0 text-[#8B4513]" />
                                <span>Lacak progress</span>
                            </div>
                        </div>

                        {/* Form */}
                        <Form
                            action={register().url}
                            method="post"
                            resetOnSuccess={['password', 'password_confirmation']}
                            disableWhileProcessing
                        >
                            {({ processing, errors }) => (
                                <div className="space-y-5">

                                    {/* Name Field */}
                                    <div>
                                        <Label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-[#2C1810]">
                                            Nama Lengkap
                                        </Label>
                                        <Input
                                            id="name"
                                            type="text"
                                            name="name"
                                            required
                                            autoFocus
                                            autoComplete="name"
                                            placeholder="Masukkan nama lengkap"
                                            className="h-12 w-full rounded-xl border border-[#E8DDD0] bg-[#FDF8F3] px-4 text-[#2C1810] placeholder:text-[#8B7355]/50 focus:border-[#8B4513] focus:ring-2 focus:ring-[#8B4513]/20 focus:outline-none"
                                        />
                                        <InputError message={errors.name} />
                                    </div>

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
                                            autoComplete="email"
                                            placeholder="nama@email.com"
                                            className="h-12 w-full rounded-xl border border-[#E8DDD0] bg-[#FDF8F3] px-4 text-[#2C1810] placeholder:text-[#8B7355]/50 focus:border-[#8B4513] focus:ring-2 focus:ring-[#8B4513]/20 focus:outline-none"
                                        />
                                        <InputError message={errors.email} />
                                    </div>

                                    {/* Password Field */}
                                    <div>
                                        <Label htmlFor="password" className="mb-1.5 block text-sm font-semibold text-[#2C1810]">
                                            Password
                                        </Label>
                                        <PasswordInput
                                            id="password"
                                            name="password"
                                            required
                                            autoComplete="new-password"
                                            placeholder="Minimal 8 karakter"
                                            className="w-full"
                                        />
                                        <InputError message={errors.password} />
                                    </div>

                                    {/* Confirm Password Field */}
                                    <div>
                                        <Label htmlFor="password_confirmation" className="mb-1.5 block text-sm font-semibold text-[#2C1810]">
                                            Konfirmasi Password
                                        </Label>
                                        <PasswordInput
                                            id="password_confirmation"
                                            name="password_confirmation"
                                            required
                                            autoComplete="new-password"
                                            placeholder="Ulangi password"
                                            className="w-full"
                                        />
                                        <InputError message={errors.password_confirmation} />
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
                                        Daftar Sekarang
                                    </Button>
                                </div>
                            )}
                        </Form>

                        {/* Terms */}
                        <p className="mt-4 text-center text-xs text-[#8B7355]">
                            Dengan mendaftar, kamu menyetujui{' '}
                            <Link href="#" className="font-semibold text-[#8B4513] hover:underline">Syarat & Ketentuan</Link>
                            {' '}dan{' '}
                            <Link href="#" className="font-semibold text-[#8B4513] hover:underline">Kebijakan Privasi</Link>
                        </p>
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

Register.layout = {
    title: 'Daftar di Pojok Baca',
    description: 'Buat akun untuk mulai membaca',
};