import { Head, usePage, router } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { Heart, Bookmark, Clock, ChevronLeft, Star, BookOpen, ExternalLink } from 'lucide-react';
import LoadingSkeleton from '@/components/loading-skeleton';
import { getBookDetails, checkFavorite, getCurrentlyReading } from '@/lib/api';
import type { Book, ReadingHistory } from '@/types/book';

export default function BookDetail({ bookId }: { bookId: string }) {
    const { auth } = usePage().props;
    const [book, setBook] = useState<Book | null>(null);
    const [loading, setLoading] = useState(true);
    const [isFavorited, setIsFavorited] = useState(false);
    const [favoriteId, setFavoriteId] = useState<number | null>(null);
    const [readingHistory, setReadingHistory] = useState<ReadingHistory | null>(null);
    const [isReading, setIsReading] = useState(false);

    useEffect(() => {
        loadBookData();
    }, [bookId]);

    const loadBookData = async () => {
        setLoading(true);
        try {
            const [bookResult] = await Promise.all([
                getBookDetails(bookId),
            ]);

            if (bookResult.data) {
                setBook(bookResult.data);

                // Check favorite status
                const favResult = await checkFavorite(bookId);
                if (favResult.data?.isFavorited) {
                    setIsFavorited(true);
                    setFavoriteId(favResult.data.favorite?.id || null);
                }

                // Check reading status
                const readingResult = await getCurrentlyReading('current');
                const currentBook = readingResult.data?.find(
                    (r: ReadingHistory) => r.google_book_id === bookId
                );
                if (currentBook) {
                    setReadingHistory(currentBook);
                    setIsReading(true);
                }
            }
        } catch (error) {
            console.error('Failed to load book:', error);
        } finally {
            setLoading(false);
        }
    };

    const toggleFavorite = () => {
        if (!auth.user || !book) return;

        if (isFavorited && favoriteId) {
            router.delete(`/favorites/${favoriteId}`, {
                preserveScroll: true,
                onSuccess: () => {
                    setIsFavorited(false);
                    setFavoriteId(null);
                },
            });
        } else {
            router.post('/favorites', {
                google_book_id: book.id,
                title: book.title,
                authors: Array.isArray(book.authors) ? book.authors.join(', ') : book.authors,
                thumbnail: book.thumbnail,
                description: book.description,
                page_count: book.pageCount,
            }, {
                preserveScroll: true,
                onSuccess: (page: any) => {
                    // Get the new favorite ID from the flash data or props
                    const newFavorite = (page.props as any).favorites?.find(
                        (f: any) => f.google_book_id === book.id
                    );
                    if (newFavorite) {
                        setFavoriteId(newFavorite.id);
                    }
                    setIsFavorited(true);
                },
            });
        }
    };

    const toggleReading = () => {
        if (!auth.user || !book) return;

        if (isReading && readingHistory) {
            router.post('/reading', {
                google_book_id: book.id,
                title: book.title,
                authors: Array.isArray(book.authors) ? book.authors.join(', ') : book.authors,
                thumbnail: book.thumbnail,
                total_pages: book.pageCount,
                action: 'pause',
            }, {
                preserveScroll: true,
                onSuccess: () => {
                    setIsReading(false);
                    setReadingHistory(null);
                },
            });
        } else {
            router.post('/reading', {
                google_book_id: book.id,
                title: book.title,
                authors: Array.isArray(book.authors) ? book.authors.join(', ') : book.authors,
                thumbnail: book.thumbnail,
                total_pages: book.pageCount,
                action: 'start',
                current_page: readingHistory?.current_page || 0,
                percent_read: readingHistory?.percent_read || 0,
            }, {
                preserveScroll: true,
                onSuccess: () => {
                    setIsReading(true);
                },
            });
        }
    };

    const handleStartReading = () => {
        if (!auth.user || !book) return;

        router.post('/reading', {
            google_book_id: book.id,
            title: book.title,
            authors: Array.isArray(book.authors) ? book.authors.join(', ') : book.authors,
            thumbnail: book.thumbnail,
            total_pages: book.pageCount,
            action: 'start',
        }, {
            onSuccess: () => {
                setIsReading(true);
            },
        });
    };

    if (loading) {
        return (
            <>
                <Head title="Memuat..." />
                <LoadingSkeleton variant="detail" />
            </>
        );
    }

    if (!book) {
        return (
            <>
                <Head title="Buku Tidak Ditemukan" />
                <div className="flex min-h-[50vh] items-center justify-center">
                    <div className="text-center">
                        <BookOpen className="mx-auto h-16 w-16 text-muted-foreground" />
                        <h2 className="mt-4 font-serif text-xl font-semibold">Buku Tidak Ditemukan</h2>
                        <p className="mt-2 text-muted-foreground">Buku yang kamu cari tidak tersedia</p>
                    </div>
                </div>
            </>
        );
    }

    const authors = Array.isArray(book.authors) ? book.authors : [book.authors || 'Unknown Author'];

    return (
        <>
            <Head title={`${book.title} - Pojok Baca`} />

            <div className="space-y-8">
                {/* Book Header */}
                <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
                    {/* Cover */}
                    <div className="mx-auto lg:mx-0">
                        <div className="relative aspect-[2/3] w-full max-w-[220px] overflow-hidden rounded-xl bg-secondary shadow-xl">
                            {book.largeThumbnail || book.thumbnail ? (
                                <img
                                    src={book.largeThumbnail || book.thumbnail}
                                    alt={book.title}
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <div className="flex h-full items-center justify-center">
                                    <BookOpen className="h-16 w-16 text-muted-foreground" />
                                </div>
                            )}
                        </div>

                        {/* Progress Bar if reading */}
                        {isReading && readingHistory && (
                            <div className="mt-4 max-w-[220px]">
                                <div className="mb-1 flex justify-between text-xs">
                                    <span className="text-muted-foreground">Progress</span>
                                    <span className="font-medium text-primary">{Math.round(readingHistory.percent_read)}%</span>
                                </div>
                                <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                                    <div
                                        className="h-full rounded-full bg-primary transition-all"
                                        style={{ width: `${readingHistory.percent_read}%` }}
                                    />
                                </div>
                                <p className="mt-1 text-center text-xs text-muted-foreground">
                                    Halaman {readingHistory.current_page} / {readingHistory.total_pages || '?'}
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Info */}
                    <div className="space-y-6">
                        <div>
                            <h1 className="font-serif text-3xl font-bold leading-tight text-foreground lg:text-4xl">
                                {book.title}
                            </h1>
                            <p className="mt-3 text-lg text-muted-foreground">
                                oleh {authors.join(', ')}
                            </p>
                        </div>

                        {/* Rating */}
                        {book.averageRating && (
                            <div className="flex items-center gap-2">
                                <div className="flex">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`h-5 w-5 ${
                                                i < Math.round(book.averageRating || 0)
                                                    ? 'fill-amber-400 text-amber-400'
                                                    : 'text-muted'
                                            }`}
                                        />
                                    ))}
                                </div>
                                <span className="font-medium">{book.averageRating.toFixed(1)}</span>
                                <span className="text-muted-foreground">({book.ratingsCount?.toLocaleString()} ulasan)</span>
                            </div>
                        )}

                        {/* Meta */}
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                            {book.publisher && (
                                <span>Penerbit: <strong className="text-foreground">{book.publisher}</strong></span>
                            )}
                            {book.publishedDate && (
                                <span>Tahun: <strong className="text-foreground">{book.publishedDate.slice(0, 4)}</strong></span>
                            )}
                            {book.pageCount && (
                                <span>Halaman: <strong className="text-foreground">{book.pageCount}</strong></span>
                            )}
                            {book.language && (
                                <span>Bahasa: <strong className="text-foreground uppercase">{book.language}</strong></span>
                            )}
                        </div>

                        {/* Categories */}
                        {book.categories && book.categories.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                {book.categories.map((category, index) => (
                                    <span
                                        key={index}
                                        className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                                    >
                                        {category}
                                    </span>
                                ))}
                            </div>
                        )}

                        {/* Actions */}
                        <div className="flex flex-wrap gap-3">
                            {isReading ? (
                                <button
                                    onClick={toggleReading}
                                    className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground transition-all hover:bg-primary/90"
                                >
                                    <Clock className="h-5 w-5" />
                                    Sedang Dibaca
                                </button>
                            ) : (
                                <button
                                    onClick={handleStartReading}
                                    className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground transition-all hover:bg-primary/90"
                                >
                                    <BookOpen className="h-5 w-5" />
                                    Mulai Baca
                                </button>
                            )}

                            <button
                                onClick={toggleFavorite}
                                className={`inline-flex items-center gap-2 rounded-xl border-2 px-6 py-3 font-semibold transition-all ${
                                    isFavorited
                                        ? 'border-primary bg-primary text-primary-foreground'
                                        : 'border-border text-foreground hover:border-primary hover:text-primary'
                                }`}
                            >
                                <Heart className={`h-5 w-5 ${isFavorited ? 'fill-current' : ''}`} />
                                {isFavorited ? 'Di Favoritkan' : 'Tambah Favorit'}
                            </button>

                            {book.infoLink && (
                                <a
                                    href={book.infoLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-xl border-2 border-border px-6 py-3 font-semibold text-foreground transition-all hover:border-primary hover:text-primary"
                                >
                                    <ExternalLink className="h-5 w-5" />
                                    Info Lebih Lanjut
                                </a>
                            )}
                        </div>
                    </div>
                </div>

                {/* Description */}
                {book.description && (
                    <div className="rounded-xl bg-card p-6 shadow-sm">
                        <h2 className="mb-4 font-serif text-xl font-semibold text-foreground">Deskripsi</h2>
                        <div
                            className="prose prose-sm max-w-none text-muted-foreground"
                            dangerouslySetInnerHTML={{ __html: book.description }}
                        />
                    </div>
                )}

                {/* Access Info */}
                {(book.pdfAccess || book.epubAccess) && (
                    <div className="rounded-xl bg-secondary p-6">
                        <h2 className="mb-3 font-serif text-lg font-semibold text-foreground">Ketersediaan</h2>
                        <div className="flex gap-4">
                            {book.epubAccess && (
                                <span className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm font-medium">
                                    <BookOpen className="h-4 w-4 text-primary" />
                                    EPUB Tersedia
                                </span>
                            )}
                            {book.pdfAccess && (
                                <span className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm font-medium">
                                    <BookOpen className="h-4 w-4 text-primary" />
                                    PDF Tersedia
                                </span>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}