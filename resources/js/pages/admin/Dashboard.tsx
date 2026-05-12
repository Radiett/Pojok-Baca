import { Head, Link } from '@inertiajs/react';
import { Users, BookOpen, Heart, Bookmark, TrendingUp, Calendar, Shield } from 'lucide-react';

export default function AdminDashboard({
    stats,
    recentUsers,
    popularBooks,
}: {
    stats: any;
    recentUsers: any[];
    popularBooks: any[];
}) {
    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });
    };

    return (
        <>
            <Head title="Admin Dashboard - Pojok Baca" />

            <div className="space-y-8">
                {/* Header */}
                <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                        <Shield className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                        <h1 className="font-serif text-2xl font-bold text-foreground">Dashboard Admin</h1>
                        <p className="text-sm text-muted-foreground">Kelola dan pantau aktivitas platform</p>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-xl bg-gradient-to-br from-primary to-primary/80 p-6 text-white">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-white/70">Total Pengguna</p>
                                <p className="mt-1 text-3xl font-bold">{stats.total_users}</p>
                            </div>
                            <Users className="h-10 w-10 text-white/50" />
                        </div>
                        <div className="mt-4 flex gap-4 text-sm">
                            <span className="text-white/70">
                                <span className="font-medium text-white">{stats.total_admins}</span> admin
                            </span>
                            <span className="text-white/70">
                                <span className="font-medium text-white">{stats.total_regular_users}</span> pengguna
                            </span>
                        </div>
                    </div>

                    <div className="rounded-xl bg-card p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-muted-foreground">Sedang Membaca</p>
                                <p className="mt-1 text-3xl font-bold text-foreground">{stats.currently_reading}</p>
                            </div>
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                                <BookOpen className="h-6 w-6 text-primary" />
                            </div>
                        </div>
                        <p className="mt-2 text-xs text-muted-foreground">
                            {stats.completed_reads} buku selesai dibaca
                        </p>
                    </div>

                    <div className="rounded-xl bg-card p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-muted-foreground">Total Favorit</p>
                                <p className="mt-1 text-3xl font-bold text-foreground">{stats.total_favorites}</p>
                            </div>
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/20">
                                <Heart className="h-6 w-6 text-accent" />
                            </div>
                        </div>
                        <p className="mt-2 text-xs text-muted-foreground">
                            {stats.total_bookmarks} bookmark dibuat
                        </p>
                    </div>

                    <div className="rounded-xl bg-card p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-muted-foreground">Pengguna Baru</p>
                                <p className="mt-1 text-3xl font-bold text-foreground">{stats.new_users_this_week}</p>
                            </div>
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary">
                                <TrendingUp className="h-6 w-6 text-secondary-foreground" />
                            </div>
                        </div>
                        <p className="mt-2 text-xs text-muted-foreground">Minggu ini</p>
                    </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                    {/* Recent Users */}
                    <div className="rounded-xl bg-card p-6 shadow-sm">
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="font-serif text-lg font-semibold text-foreground">Pengguna Terbaru</h2>
                            <Link
                                href="/admin/users"
                                className="text-sm text-primary hover:underline"
                            >
                                Lihat semua
                            </Link>
                        </div>
                        <div className="space-y-3">
                            {recentUsers.length > 0 ? (
                                recentUsers.map((user) => (
                                    <div
                                        key={user.id}
                                        className="flex items-center justify-between border-b border-border pb-3 last:border-0 last:pb-0"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                                                {user.name.charAt(0).toUpperCase()}
                                            </div>
                                            <div>
                                                <div className="font-medium text-foreground">{user.name}</div>
                                                <div className="text-xs text-muted-foreground">{user.email}</div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                                user.role === 'admin'
                                                    ? 'bg-primary/10 text-primary'
                                                    : 'bg-secondary text-secondary-foreground'
                                            }`}>
                                                {user.role}
                                            </span>
                                            <div className="mt-1 text-xs text-muted-foreground">
                                                {formatDate(user.created_at)}
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-center text-muted-foreground">Belum ada pengguna</p>
                            )}
                        </div>
                    </div>

                    {/* Popular Books */}
                    <div className="rounded-xl bg-card p-6 shadow-sm">
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="font-serif text-lg font-semibold text-foreground">Buku Populer</h2>
                        </div>
                        <div className="space-y-3">
                            {popularBooks.length > 0 ? (
                                popularBooks.map((book, index) => (
                                    <div
                                        key={book.google_book_id}
                                        className="flex items-center gap-3 border-b border-border pb-3 last:border-0 last:pb-0"
                                    >
                                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                                            {index + 1}
                                        </div>
                                        <div className="h-10 w-8 overflow-hidden rounded">
                                            {book.thumbnail ? (
                                                <img
                                                    src={book.thumbnail}
                                                    alt={book.title}
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-full w-full items-center justify-center bg-secondary">
                                                    <BookOpen className="h-4 w-4 text-muted-foreground" />
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex flex-1 flex-col">
                                            <div className="line-clamp-1 text-sm font-medium text-foreground">
                                                {book.title}
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                            <Heart className="h-4 w-4 fill-primary text-primary" />
                                            {book.favorite_count}
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-center text-muted-foreground">Belum ada data</p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="rounded-xl bg-card p-6 shadow-sm">
                    <h2 className="mb-4 font-serif text-lg font-semibold text-foreground">Aksi Cepat</h2>
                    <div className="flex flex-wrap gap-3">
                        <Link
                            href="/admin/users"
                            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                        >
                            <Users className="h-4 w-4" />
                            Kelola Pengguna
                        </Link>
                        <Link
                            href="/home"
                            className="inline-flex items-center gap-2 rounded-lg bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/80"
                        >
                            <BookOpen className="h-4 w-4" />
                            Lihat Perpustakaan
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}