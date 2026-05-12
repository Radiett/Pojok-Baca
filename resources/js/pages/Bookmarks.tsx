import { Head, usePage, router } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { Bookmark, BookOpen, Trash2, Clock } from 'lucide-react';
import { getBookmarks, removeBookmark } from '@/lib/api';
import EmptyState from '@/components/empty-state';
import LoadingSkeleton from '@/components/loading-skeleton';
import type { Bookmark as BookmarkType } from '@/types/book';

export default function Bookmarks() {
    const { auth } = usePage().props;
    const [bookmarks, setBookmarks] = useState<BookmarkType[]>([]);
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState<number | null>(null);

    useEffect(() => {
        loadBookmarks();
    }, []);

    const loadBookmarks = async () => {
        setLoading(true);
        try {
            const result = await getBookmarks();
            if (result.data) {
                setBookmarks(result.data);
            }
        } catch (error) {
            console.error('Failed to load bookmarks:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleRemove = (id: number) => {
        setDeletingId(id);
        router.delete(`/bookmarks/${id}`, {
            preserveScroll: true,
            onSuccess: () => {
                setBookmarks(bookmarks.filter(b => b.id !== id));
                setDeletingId(null);
            },
            onError: () => {
                setDeletingId(null);
            },
        });
    };

    const formatDate = (dateString?: string) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });
    };

    return (
        <>
            <Head title="Bookmark - Pojok Baca" />

            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                        <Bookmark className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                        <h1 className="font-serif text-2xl font-bold text-foreground">Bookmark</h1>
                        <p className="text-sm text-muted-foreground">
                            {bookmarks.length} bookmark tersimpan
                        </p>
                    </div>
                </div>

                {/* Content */}
                {loading ? (
                    <LoadingSkeleton count={6} variant="list" />
                ) : bookmarks.length > 0 ? (
                    <div className="space-y-3">
                        {bookmarks.map((bookmark) => (
                            <div
                                key={bookmark.id}
                                className="group relative flex items-center gap-4 rounded-xl bg-card p-4 shadow-sm transition-all hover:shadow-md"
                            >
                                <a href={`/book/${bookmark.google_book_id}`} className="flex flex-1 items-center gap-4">
                                    <div className="h-20 w-14 shrink-0 overflow-hidden rounded-lg bg-secondary">
                                        {bookmark.thumbnail ? (
                                            <img
                                                src={bookmark.thumbnail}
                                                alt={bookmark.title}
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-full items-center justify-center">
                                                <BookOpen className="h-6 w-6 text-muted-foreground" />
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex flex-1 flex-col">
                                        <h3 className="line-clamp-2 font-serif text-base font-semibold text-foreground">
                                            {bookmark.title}
                                        </h3>
                                        <p className="mt-1 text-sm text-muted-foreground">
                                            {bookmark.authors || 'Unknown Author'}
                                        </p>
                                        <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                                            {bookmark.chapter && (
                                                <span className="rounded bg-secondary px-2 py-1">
                                                    {bookmark.chapter}
                                                </span>
                                            )}
                                            {bookmark.page_position && (
                                                <span className="flex items-center gap-1">
                                                    <BookOpen className="h-3 w-3" />
                                                    Halaman {bookmark.page_position}
                                                </span>
                                            )}
                                            <span className="flex items-center gap-1">
                                                <Clock className="h-3 w-3" />
                                                {formatDate(bookmark.last_read_at || bookmark.created_at)}
                                            </span>
                                        </div>
                                        <div className="mt-2 h-1.5 w-32 overflow-hidden rounded-full bg-secondary">
                                            <div
                                                className="h-full rounded-full bg-primary"
                                                style={{ width: `${bookmark.percent_read}%` }}
                                            />
                                        </div>
                                    </div>
                                </a>
                                <button
                                    onClick={() => handleRemove(bookmark.id)}
                                    disabled={deletingId === bookmark.id}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 rounded-lg p-2 text-muted-foreground opacity-0 transition-all hover:bg-destructive/10 hover:text-destructive group-hover:opacity-100 disabled:opacity-50"
                                >
                                    <Trash2 className="h-5 w-5" />
                                </button>
                            </div>
                        ))}
                    </div>
                ) : (
                    <EmptyState
                        icon="bookmark"
                        title="Belum ada bookmark"
                        description="Simpan posisi bacamu dengan membuat bookmark di halaman buku"
                        action={{
                            label: 'Cari Buku',
                            onClick: () => router.get('/search'),
                        }}
                    />
                )}
            </div>
        </>
    );
}