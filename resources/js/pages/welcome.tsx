import { Head, Link, usePage } from '@inertiajs/react';
import { BookOpen, Heart, Bookmark, Sparkles, Search } from 'lucide-react';

export default function Welcome() {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Pojok Baca" />
            <div className="min-h-screen bg-bookshelf">
                {/* Header */}
                <header className="fixed left-0 right-0 top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md">
                    <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center gap-2">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                                <BookOpen className="h-5 w-5 text-primary-foreground" />
                            </div>
                            <span className="font-serif text-xl font-bold text-foreground">Pojok Baca</span>
                        </div>

                        <nav className="flex items-center gap-4">
                            {auth.user ? (
                                <Link
                                    href="/home"
                                    className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                                >
                                    Buka Perpustakaan
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href="/login"
                                        className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                                    >
                                        Masuk
                                    </Link>
                                    <Link
                                        href="/register"
                                        className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                                    >
                                        Daftar
                                    </Link>
                                </>
                            )}
                        </nav>
                    </div>
                </header>

                {/* Hero Section */}
                <section className="relative flex min-h-[90vh] items-center justify-center px-4 pt-16">
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
                        <div className="absolute -bottom-20 -right-20 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
                    </div>

                    <div className="relative z-10 mx-auto max-w-4xl text-center">
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 shadow-sm">
                            <Sparkles className="h-4 w-4 text-accent" />
                            <span className="text-sm text-muted-foreground"> Perpustakaan digital untuk semua</span>
                        </div>

                        <h1 className="font-serif text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl">
                            Temukan Dunia<br />
                            <span className="text-primary">Lewat Setiap Halaman</span>
                        </h1>

                        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
                            Akses ribuan buku dari Google Books. Simpan favorit, lacak progres membaca, dan buat bookmark untuk nanti.
                        </p>

                        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                            {auth.user ? (
                                <Link
                                    href="/home"
                                    className="group inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-4 text-lg font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30"
                                >
                                    Buka Perpustakaan
                                    <svg className="h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href="/register"
                                        className="group inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-4 text-lg font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30"
                                    >
                                        Mulai Membaca
                                        <svg className="h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </Link>
                                    <Link
                                        href="/login"
                                        className="inline-flex items-center gap-2 rounded-xl border-2 border-border px-8 py-4 text-lg font-semibold text-foreground transition-all hover:border-primary hover:text-primary"
                                    >
                                        Masuk
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="border-t border-border/50 bg-secondary/30 py-20">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="grid gap-8 md:grid-cols-3">
                            <div className="group rounded-2xl bg-card p-8 shadow-sm transition-all hover:shadow-lg">
                                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                                    <Search className="h-6 w-6 text-primary" />
                                </div>
                                <h3 className="font-serif text-xl font-semibold text-foreground">Cari Buku</h3>
                                <p className="mt-3 text-muted-foreground">
                                    Temukan jutaan buku dari Google Books dengan search yang cepat dan akurat.
                                </p>
                            </div>

                            <div className="group rounded-2xl bg-card p-8 shadow-sm transition-all hover:shadow-lg">
                                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent/20">
                                    <Heart className="h-6 w-6 text-accent" />
                                </div>
                                <h3 className="font-serif text-xl font-semibold text-foreground">Koleksi Favorit</h3>
                                <p className="mt-3 text-muted-foreground">
                                    Simpan buku-buku favoritmu dan akses kapan saja dengan mudah.
                                </p>
                            </div>

                            <div className="group rounded-2xl bg-card p-8 shadow-sm transition-all hover:shadow-lg">
                                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-secondary">
                                    <Bookmark className="h-6 w-6 text-secondary-foreground" />
                                </div>
                                <h3 className="font-serif text-xl font-semibold text-foreground">Lacak Progress</h3>
                                <p className="mt-3 text-muted-foreground">
                                    Pantau progress membaca dan buat bookmark di posisi yang kamu tinggalkan.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="border-t border-border/50 bg-card py-8">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                            <div className="flex items-center gap-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                                    <BookOpen className="h-4 w-4 text-primary-foreground" />
                                </div>
                                <span className="font-serif text-lg font-bold text-foreground">Pojok Baca</span>
                            </div>
                            <p className="text-sm text-muted-foreground">
                                Built with love for book lovers.
                            </p>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}