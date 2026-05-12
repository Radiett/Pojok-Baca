import { Head, usePage, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import { User, Mail, Shield, BookOpen, Heart, Bookmark, Clock, LogOut } from 'lucide-react';
import { logout } from '@/routes';

export default function Profile() {
    const { auth } = usePage().props;
    const user = auth.user;

    return (
        <>
            <Head title="Profil - Pojok Baca" />

            <div className="space-y-6">
                {/* Profile Header */}
                <div className="overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-primary/80 text-white">
                    <div className="p-8">
                        <div className="flex items-center gap-6">
                            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white/20 text-3xl font-bold">
                                {user?.name?.charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <h1 className="font-serif text-3xl font-bold">{user?.name}</h1>
                                <div className="mt-2 flex items-center gap-4 text-white/80">
                                    <span className="flex items-center gap-2 text-sm">
                                        <Mail className="h-4 w-4" />
                                        {user?.email}
                                    </span>
                                    <span className="flex items-center gap-2 text-sm">
                                        <Shield className="h-4 w-4" />
                                        {user?.role === 'admin' ? 'Admin' : 'Pengguna'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Links */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <Link
                        href="/favorites"
                        className="flex items-center gap-4 rounded-xl bg-card p-5 shadow-sm transition-all hover:shadow-md"
                    >
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                            <Heart className="h-6 w-6 text-primary fill-primary" />
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-foreground">Favorit</div>
                            <div className="text-sm text-muted-foreground">Buku yang disukai</div>
                        </div>
                    </Link>

                    <Link
                        href="/bookmarks"
                        className="flex items-center gap-4 rounded-xl bg-card p-5 shadow-sm transition-all hover:shadow-md"
                    >
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                            <Bookmark className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-foreground">Bookmark</div>
                            <div className="text-sm text-muted-foreground">Posisi baca tersimpan</div>
                        </div>
                    </Link>

                    <Link
                        href="/currently-reading"
                        className="flex items-center gap-4 rounded-xl bg-card p-5 shadow-sm transition-all hover:shadow-md"
                    >
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                            <Clock className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-foreground">Sedang Dibaca</div>
                            <div className="text-sm text-muted-foreground">Progres membacamu</div>
                        </div>
                    </Link>

                    <Link
                        href="/search"
                        className="flex items-center gap-4 rounded-xl bg-card p-5 shadow-sm transition-all hover:shadow-md"
                    >
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                            <BookOpen className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-foreground">Cari Buku</div>
                            <div className="text-sm text-muted-foreground">Temukan buku baru</div>
                        </div>
                    </Link>
                </div>

                {/* Account Settings */}
                <div className="rounded-xl bg-card p-6 shadow-sm">
                    <h2 className="mb-4 font-serif text-xl font-semibold text-foreground">Informasi Akun</h2>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between border-b border-border pb-4">
                            <div>
                                <div className="font-medium text-foreground">Nama</div>
                                <div className="text-sm text-muted-foreground">{user?.name}</div>
                            </div>
                            <User className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <div className="flex items-center justify-between border-b border-border pb-4">
                            <div>
                                <div className="font-medium text-foreground">Email</div>
                                <div className="text-sm text-muted-foreground">{user?.email}</div>
                            </div>
                            <Mail className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="font-medium text-foreground">Role</div>
                                <div className="text-sm text-muted-foreground">
                                    {user?.role === 'admin' ? 'Administrator' : 'Pengguna Biasa'}
                                </div>
                            </div>
                            <Shield className="h-5 w-5 text-muted-foreground" />
                        </div>
                    </div>
                </div>

                {/* Admin Panel Link */}
                {user?.role === 'admin' && (
                    <Link
                        href="/admin/dashboard"
                        className="flex items-center justify-between rounded-xl bg-secondary p-5 transition-all hover:bg-secondary/80"
                    >
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20">
                                <Shield className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <div className="text-lg font-semibold text-foreground">Panel Admin</div>
                                <div className="text-sm text-muted-foreground">Kelola pengguna dan statistik</div>
                            </div>
                        </div>
                        <svg className="h-5 w-5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </Link>
                )}

                {/* Logout */}
                <form action={logout()} method="post">
                    <button
                        type="submit"
                        className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-destructive/20 p-4 font-medium text-destructive transition-all hover:bg-destructive/10"
                    >
                        <LogOut className="h-5 w-5" />
                        Keluar
                    </button>
                </form>
            </div>
        </>
    );
}