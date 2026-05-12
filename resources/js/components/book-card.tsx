import { Link, router } from '@inertiajs/react';
import { Heart, Bookmark, BookOpen } from 'lucide-react';
import { toast } from 'sonner';
import type { BookSearchResult } from '@/types/book';

interface BookCardProps {
    book: BookSearchResult;
    showFavoriteButton?: boolean;
    showBookmarkButton?: boolean;
    isFavorited?: boolean;
    isCurrentlyReading?: boolean;
    onFavoriteChange?: (bookId: string, isFavorited: boolean) => void;
}

export default function BookCard({
    book,
    showFavoriteButton = true,
    showBookmarkButton = true,
    isFavorited = false,
    isCurrentlyReading = false,
    onFavoriteChange,
}: BookCardProps) {
    const handleFavoriteClick = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        router.post('/favorites', {
            google_book_id: book.id,
            title: book.title,
            authors: book.authors,
            thumbnail: book.thumbnail,
            description: book.description,
            page_count: book.pageCount,
        }, {
            preserveScroll: true,
            onSuccess: () => {
                toast.success('Berhasil ditambahkan ke favorit!');
                onFavoriteChange?.(book.id, true);
            },
            onError: (errors) => {
                console.error('Favorite error:', errors);
                toast.error('Gagal menambahkan ke favorit');
            },
        });
    };

    return (
        <Link
            href={`/book/${book.id}`}
            className="group relative flex flex-col overflow-hidden rounded-xl bg-card transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
        >
            <div className="relative aspect-[2/3] overflow-hidden bg-secondary">
                {book.thumbnail ? (
                    <img
                        src={book.thumbnail}
                        alt={book.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20">
                        <BookOpen className="h-12 w-12 text-muted-foreground" />
                    </div>
                )}

                {isCurrentlyReading && (
                    <div className="absolute left-2 top-2 rounded-full bg-primary px-2 py-1 text-xs font-medium text-primary-foreground">
                        Sedang Dibaca
                    </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between p-3 opacity-0 transition-all duration-300 group-hover:opacity-100">
                    {showFavoriteButton && (
                        <button
                            onClick={handleFavoriteClick}
                            className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                                isFavorited
                                    ? 'bg-primary text-primary-foreground'
                                    : 'bg-white/90 text-muted-foreground hover:bg-primary hover:text-primary-foreground'
                            }`}
                        >
                            <Heart className={`h-4 w-4 ${isFavorited ? 'fill-current' : ''}`} />
                        </button>
                    )}
                </div>
            </div>

            <div className="flex flex-1 flex-col p-4">
                <h3 className="line-clamp-2 font-serif text-sm font-semibold leading-tight text-card-foreground">
                    {book.title}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">
                    {book.authors || 'Unknown Author'}
                </p>

                {book.averageRating && (
                    <div className="mt-2 flex items-center gap-1">
                        <div className="flex">
                            {[...Array(5)].map((_, i) => (
                                <svg
                                    key={i}
                                    className={`h-3 w-3 ${
                                        i < Math.round(book.averageRating || 0)
                                            ? 'text-amber-400'
                                            : 'text-muted'
                                    }`}
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                >
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                            ))}
                        </div>
                        <span className="text-xs text-muted-foreground">
                            ({book.ratingsCount || 0})
                        </span>
                    </div>
                )}
            </div>
        </Link>
    );
}
