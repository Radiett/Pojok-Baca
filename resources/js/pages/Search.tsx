import { Head, router } from '@inertiajs/react';
import { useState, useCallback, useEffect } from 'react';
import { Search, Filter, X } from 'lucide-react';
import BookCard from '@/components/book-card';
import LoadingSkeleton from '@/components/loading-skeleton';
import EmptyState from '@/components/empty-state';
import { searchBooks } from '@/lib/api';
import type { BookSearchResult } from '@/types/book';

export default function SearchPage() {
    const [query, setQuery] = useState('');
    const [books, setBooks] = useState<BookSearchResult[]>([]);
    const [loading, setLoading] = useState(false);
    const [totalItems, setTotalItems] = useState(0);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [searched, setSearched] = useState(false);

    const handleSearch = useCallback(async (searchQuery: string, pageNum: number = 1) => {
        if (!searchQuery.trim()) return;

        setLoading(true);
        setSearched(true);

        try {
            const result = await searchBooks(searchQuery, pageNum);

            if (result.data?.items?.length) {
                if (pageNum === 1) {
                    setBooks(result.data.items);
                } else {
                    setBooks(prev => [...prev, ...result.data!.items]);
                }
                setTotalItems(result.data.totalItems);
                setHasMore(result.data.items.length === result.data.maxResults && (pageNum * result.data.maxResults) < result.data.totalItems);
                setPage(pageNum);
            } else {
                setBooks([]);
                setTotalItems(0);
                setHasMore(false);
            }
        } catch (error) {
            console.error('Search failed:', error);
            setBooks([]);
            setTotalItems(0);
            setHasMore(false);
        } finally {
            setLoading(false);
        }
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            setPage(1);
            setBooks([]);
            handleSearch(query, 1);
        }
    };

    const handleLoadMore = () => {
        if (hasMore && !loading) {
            handleSearch(query, page + 1);
        }
    };

    return (
        <>
            <Head title="Cari Buku - Pojok Baca" />

            <div className="space-y-6">
                {/* Search Header */}
                <div className="rounded-2xl bg-gradient-to-r from-primary to-primary/80 p-6 text-white">
                    <h1 className="font-serif text-2xl font-bold">Cari Buku</h1>
                    <p className="mt-1 text-white/80">
                        Temukan jutaan buku dari Open Library
                    </p>
                    <form onSubmit={handleSubmit} className="mt-4">
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                            <input
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Judul buku, penulis, atau topik..."
                                className="h-12 w-full rounded-xl border-2 border-transparent bg-white pl-12 pr-32 text-foreground placeholder:text-muted-foreground focus:border-white focus:outline-none focus:ring-2 focus:ring-white/20"
                                autoFocus
                            />
                            <button
                                type="submit"
                                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent/90"
                            >
                                Cari
                            </button>
                        </div>
                    </form>
                </div>

                {/* Results */}
                {loading && books.length === 0 ? (
                    <LoadingSkeleton count={12} variant="book-card" />
                ) : books.length > 0 ? (
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-muted-foreground">
                                Menampilkan {books.length} dari {totalItems.toLocaleString()} hasil
                            </p>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
                            {books.map((book) => (
                                <BookCard key={book.id} book={book} />
                            ))}
                        </div>

                        {hasMore && (
                            <div className="flex justify-center pt-4">
                                <button
                                    onClick={handleLoadMore}
                                    disabled={loading}
                                    className="rounded-xl border-2 border-border px-8 py-3 font-medium text-foreground transition-all hover:border-primary hover:text-primary disabled:opacity-50"
                                >
                                    {loading ? 'Memuat...' : 'Muat Lebih Banyak'}
                                </button>
                            </div>
                        )}
                    </div>
                ) : searched ? (
                    <EmptyState
                        icon="search"
                        title="Buku tidak ditemukan"
                        description={`Tidak ada hasil untuk "${query}". Coba kata kunci lain.`}
                    />
                ) : (
                    <div className="rounded-2xl border-2 border-dashed border-border p-12 text-center">
                        <Search className="mx-auto h-12 w-12 text-muted-foreground/50" />
                        <h3 className="mt-4 font-serif text-xl font-semibold text-foreground">
                            Mulai Pencarian
                        </h3>
                        <p className="mt-2 text-muted-foreground">
                            Ketik judul, penulis, atau topik untuk mencari buku
                        </p>
                    </div>
                )}
            </div>
        </>
    );
}