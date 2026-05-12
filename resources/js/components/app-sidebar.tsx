import { Link, usePage } from '@inertiajs/react';
import { BookOpen, Home, Search, Heart, Bookmark, Clock, User, Shield } from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import type { NavItem } from '@/types';

export function AppSidebar() {
    const { auth } = usePage().props;
    const isAdmin = auth.user?.role === 'admin';

    const mainNavItems: NavItem[] = [
        {
            title: 'Beranda',
            href: '/home',
            icon: Home,
        },
        {
            title: 'Cari Buku',
            href: '/search',
            icon: Search,
        },
        {
            title: 'Sedang Dibaca',
            href: '/currently-reading',
            icon: Clock,
        },
        {
            title: 'Favorit',
            href: '/favorites',
            icon: Heart,
        },
        {
            title: 'Bookmark',
            href: '/bookmarks',
            icon: Bookmark,
        },
    ];

    const adminNavItems: NavItem[] = isAdmin ? [
        {
            title: 'Dashboard Admin',
            href: '/admin/dashboard',
            icon: Shield,
        },
        {
            title: 'Kelola Pengguna',
            href: '/admin/users',
            icon: User,
        },
    ] : [];

    const footerNavItems: NavItem[] = [
        {
            title: 'Profil',
            href: '/profile',
            icon: User,
        },
    ];

    const allMainItems = [...mainNavItems, ...adminNavItems];

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/home" prefetch>
                                <div className="flex items-center gap-3">
                                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                                        <BookOpen className="h-5 w-5 text-primary-foreground" />
                                    </div>
                                    <div className="flex flex-col gap-0.5">
                                        <span className="font-serif text-lg font-bold leading-none">Pojok Baca</span>
                                    </div>
                                </div>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={allMainItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}