import { Head, usePage, router } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { Heart, BookOpen, Trash2 } from 'lucide-react';
import { getFavorites, removeFavorite } from '@/lib/api';
import EmptyState from '@/components/empty-state';
import LoadingSkeleton from '@/components/loading-skeleton';
import type { Favorite } from '@/types/book';

export default function Favorites() {
    const { auth } = usePage().props;
    const [favorites, setFavorites] = useState<Favorite[]>([]);
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState<number | null>(null);

    useEffect(() => {
        loadFavorites();
    }, []);

    const loadFavorites = async () => {
        setLoading(true);
        try {
            const result = await getFavorites();
            if (result.data) {
                setFavorites(result.data);
            }
        } catch (error) {
            console.error('Failed to load favorites:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleRemove = (id: number) => {
        setDeletingId(id);
        router.delete(`/favorites/${id}`, {
            preserveScroll: true,
            onSuccess: () => {
                setFavorites(favorites.filter(f => f.id !== id));
                setDeletingId(null);
            },
            onError: () => {
                setDeletingId(null);
            },
        });
    };

    return (
        <>
            <Head title="Favorit - Pojok Baca" />

            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                        <Heart className="h-6 w-6 text-primary fill-primary" />
                    </div>
                    <div>
                        <h1 className="font-serif text-2xl font-bold text-foreground">Buku Favorit</h1>
                        <p className="text-sm text-muted-foreground">
                            {favorites.length} buku tersimpan
                        </p>
                    </div>
                </div>

                {/* Content */}
                {loading ? (
                    <LoadingSkeleton count={6} variant="list" />
                ) : favorites.length > 0 ? (
                    <div className="space-y-3">
                        {favorites.map((book) => (
                            <div
                                key={book.id}
                                className="group relative flex items-center gap-4 rounded-xl bg-card p-4 shadow-sm transition-all hover:shadow-md"
                            >
                                <a href={`/book/${book.google_book_id}`} className="flex flex-1 items-center gap-4">
                                    <div className="h-20 w-14 shrink-0 overflow-hidden rounded-lg bg-secondary">
                                        {book.thumbnail ? (
                                            <img
                                                src={book.thumbnail}
                                                alt={book.title}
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
                                            {book.title}
                                        </h3>
                                        <p className="mt-1 text-sm text-muted-foreground">
                                            {book.authors || 'Unknown Author'}
                                        </p>
                                        {book.page_count && (
                                            <p className="mt-1 text-xs text-muted-foreground">
                                                {book.page_count} halaman
                                            </p>
                                        )}
                                    </div>
                                </a>
                                <button
                                    onClick={() => handleRemove(book.id)}
                                    disabled={deletingId === book.id}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 rounded-lg p-2 text-muted-foreground opacity-0 transition-all hover:bg-destructive/10 hover:text-destructive group-hover:opacity-100 disabled:opacity-50"
                                >
                                    <Trash2 className="h-5 w-5" />
                                </button>
                            </div>
                        ))}
                    </div>
                ) : (
                    <EmptyState
                        icon="heart"
                        title="Belum ada favorit"
                        description="Tambahkan buku ke favorit dengan menekan tombol hati di halaman buku"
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