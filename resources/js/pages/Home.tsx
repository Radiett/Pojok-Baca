import { Head, usePage, Link, router } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { BookOpen, Search, Heart, Bookmark, Clock, ChevronRight, Sparkles } from 'lucide-react';
import BookCard from '@/components/book-card';
import LoadingSkeleton from '@/components/loading-skeleton';
import EmptyState from '@/components/empty-state';
import { searchBooks, getFavorites, getCurrentlyReading, getBookmarks } from '@/lib/api';
import type { BookSearchResult, ReadingHistory, Favorite, Bookmark as BookmarkType } from '@/types/book';

export default function Home() {
    const page = usePage();
    const { auth } = page.props;
    const [recommendedBooks, setRecommendedBooks] = useState<BookSearchResult[]>([]);
    const [currentlyReading, setCurrentlyReading] = useState<ReadingHistory[]>([]);
    const [favorites, setFavorites] = useState<Favorite[]>([]);
    const [bookmarks, setBookmarks] = useState<BookmarkType[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadData();
    }, [page.url, page.version]);

    const loadData = async () => {
        setLoading(true);
        console.log('[Home] Loading data...');
        try {
            const [favResult, readingResult, bookmarkResult, booksResult] = await Promise.all([
                getFavorites(),
                getCurrentlyReading('current'),
                getBookmarks(),
                searchBooks('bestseller fiction'),
            ]);

            console.log('[Home] Results:', {
                favorites: favResult.data?.length,
                reading: readingResult.data?.length,
                bookmarks: bookmarkResult.data?.length,
                books: booksResult.data?.items?.length,
                favoritesError: favResult.error,
                readingError: readingResult.error,
                bookmarkError: bookmarkResult.error,
                booksError: booksResult.error,
            });

            if (favResult.data) setFavorites(favResult.data);
            if (readingResult.data) setCurrentlyReading(readingResult.data);
            if (bookmarkResult.data) setBookmarks(bookmarkResult.data);
            if (booksResult.data?.items && Array.isArray(booksResult.data.items)) {
                setRecommendedBooks(booksResult.data.items.slice(0, 12));
            }
        } catch (error) {
            console.error('Failed to load data:', error);
        } finally {
            setLoading(false);
        }
    };

    const removeFromFavorites = (id: number) => {
        router.delete(`/favorites/${id}`, {
            preserveScroll: true,
            onSuccess: () => {
                setFavorites(favorites.filter(f => f.id !== id));
            },
        });
    };

    const removeReading = (id: number) => {
        router.delete(`/reading/${id}`, {
            preserveScroll: true,
            onSuccess: () => {
                setCurrentlyReading(currentlyReading.filter(r => r.id !== id));
            },
        });
    };

    return (
        <>
            <Head title="Beranda - Pojok Baca" />

            <div className="space-y-10 pb-10">
                {/* Welcome Section */}
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary via-primary/90 to-accent p-8 text-white">
                    <div className="relative z-10">
                        <div className="flex items-center gap-2 text-white/80">
                            <Sparkles className="h-4 w-4" />
                            <span className="text-sm font-medium">Selamat datang kembali</span>
                        </div>
                        <h1 className="mt-2 font-serif text-3xl font-bold">
                            Halo, {auth.user?.name?.split(' ')[0]}! 👋
                        </h1>
                        <p className="mt-2 text-white/80">
                            Mau baca apa hari ini? Temukan buku baru atau lanjutkan membacamu.
                        </p>
                        <Link
                            href="/search"
                            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-primary shadow-lg transition-all hover:bg-white/90 hover:shadow-xl"
                        >
                            <Search className="h-5 w-5" />
                            Cari Buku
                        </Link>
                    </div>
                    <div className="absolute -right-8 -bottom-8 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
                    <div className="absolute -right-4 -top-4 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
                </div>

                {/* Continue Reading */}
                {currentlyReading.length > 0 && (
                    <section>
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-foreground">
                                <Clock className="h-5 w-5 text-primary" />
                                Sedang Dibaca
                            </h2>
                            <Link
                                href="/currently-reading"
                                className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary"
                            >
                                Lihat semua
                                <ChevronRight className="h-4 w-4" />
                            </Link>
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {currentlyReading.slice(0, 3).map((book) => (
                                <Link
                                    key={book.id}
                                    href={`/book/${book.google_book_id}`}
                                    className="group flex gap-4 rounded-xl bg-card p-4 shadow-sm transition-all hover:shadow-md"
                                >
                                    <div className="h-24 w-16 shrink-0 overflow-hidden rounded-lg bg-secondary">
                                        {book.thumbnail ? (
                                            <img
                                                src={book.thumbnail}
                                                alt={book.title}
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-full items-center justify-center">
                                                <BookOpen className="h-8 w-8 text-muted-foreground" />
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex flex-1 flex-col justify-center">
                                        <h3 className="line-clamp-2 font-serif text-sm font-semibold">{book.title}</h3>
                                        <p className="mt-1 text-xs text-muted-foreground">{book.authors}</p>
                                        <div className="mt-2">
                                            <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                                                <div
                                                    className="h-full rounded-full bg-primary transition-all"
                                                    style={{ width: `${book.percent_read}%` }}
                                                />
                                            </div>
                                            <span className="mt-1 text-xs text-muted-foreground">
                                                {Math.round(book.percent_read)}% selesai
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}

                {/* Favorites */}
                {favorites.length > 0 && (
                    <section>
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-foreground">
                                <Heart className="h-5 w-5 text-primary fill-primary" />
                                Favorit
                            </h2>
                            <Link
                                href="/favorites"
                                className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary"
                            >
                                Lihat semua
                                <ChevronRight className="h-4 w-4" />
                            </Link>
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                            {favorites.slice(0, 5).map((book) => (
                                <Link
                                    key={book.id}
                                    href={`/book/${book.google_book_id}`}
                                    className="group relative flex flex-col overflow-hidden rounded-xl bg-card shadow-sm transition-all hover:shadow-md"
                                >
                                    <div className="relative aspect-[2/3] overflow-hidden bg-secondary">
                                        {book.thumbnail ? (
                                            <img
                                                src={book.thumbnail}
                                                alt={book.title}
                                                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                            />
                                        ) : (
                                            <div className="flex h-full items-center justify-center">
                                                <BookOpen className="h-12 w-12 text-muted-foreground" />
                                            </div>
                                        )}
                                    </div>
                                    <div className="p-3">
                                        <h3 className="line-clamp-2 font-serif text-sm font-semibold">{book.title}</h3>
                                        <p className="mt-1 text-xs text-muted-foreground">{book.authors}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}

                {/* Bookmarks */}
                {bookmarks.length > 0 && (
                    <section>
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-foreground">
                                <Bookmark className="h-5 w-5 text-primary" />
                                Bookmark
                            </h2>
                            <Link
                                href="/bookmarks"
                                className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary"
                            >
                                Lihat semua
                                <ChevronRight className="h-4 w-4" />
                            </Link>
                        </div>
                        <div className="space-y-3">
                            {bookmarks.slice(0, 4).map((bookmark) => (
                                <Link
                                    key={bookmark.id}
                                    href={`/book/${bookmark.google_book_id}`}
                                    className="group flex items-center gap-4 rounded-xl bg-card p-4 shadow-sm transition-all hover:shadow-md"
                                >
                                    <div className="h-16 w-12 shrink-0 overflow-hidden rounded-lg bg-secondary">
                                        {bookmark.thumbnail ? (
                                            <img
                                                src={bookmark.thumbnail}
                                                alt={bookmark.title}
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-full items-center justify-center">
                                                <Bookmark className="h-6 w-6 text-muted-foreground" />
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex flex-1 flex-col">
                                        <h3 className="line-clamp-1 font-serif text-sm font-semibold">{bookmark.title}</h3>
                                        <p className="mt-1 text-xs text-muted-foreground">
                                            Halaman {bookmark.page_position || '-'}
                                        </p>
                                    </div>
                                    <ChevronRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
                                </Link>
                            ))}
                        </div>
                    </section>
                )}

                {/* Recommended Books */}
                <section>
                    <div className="mb-4 flex items-center justify-between">
                        <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-foreground">
                            <Sparkles className="h-5 w-5 text-primary" />
                            Rekomendasi Untukmu
                        </h2>
                        <Link
                            href="/search"
                            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary"
                        >
                            Lihat lebih banyak
                            <ChevronRight className="h-4 w-4" />
                        </Link>
                    </div>

                    {loading ? (
                        <LoadingSkeleton count={10} variant="book-card" />
                    ) : recommendedBooks.length > 0 ? (
                        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                            {recommendedBooks.map((book) => (
                                <BookCard key={book.id} book={book} />
                            ))}
                        </div>
                    ) : (
                        <EmptyState
                            icon="book"
                            title="Tidak ada rekomendasi"
                            description="Cari buku untuk melihat rekomendasi kami"
                            action={{
                                label: 'Cari Buku',
                                onClick: () => router.get('/search'),
                            }}
                        />
                    )}
                </section>
            </div>
        </>
    );
}