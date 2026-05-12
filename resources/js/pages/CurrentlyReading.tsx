import { Head, usePage, router } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { BookOpen, Clock, CheckCircle, Trash2, Play, Pause } from 'lucide-react';
import { getCurrentlyReading, updateReadingProgress, removeReadingHistory } from '@/lib/api';
import EmptyState from '@/components/empty-state';
import LoadingSkeleton from '@/components/loading-skeleton';
import type { ReadingHistory } from '@/types/book';

export default function CurrentlyReading() {
    const { auth } = usePage().props;
    const [currentBooks, setCurrentBooks] = useState<ReadingHistory[]>([]);
    const [completedBooks, setCompletedBooks] = useState<ReadingHistory[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'reading' | 'completed'>('reading');
    const [processing, setProcessing] = useState<number | null>(null);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        setLoading(true);
        try {
            const result = await getCurrentlyReading('all');
            if (result.data) {
                const current = result.data.filter((r: ReadingHistory) => r.is_currently_reading);
                const completed = result.data.filter((r: ReadingHistory) => r.completed_at);
                setCurrentBooks(current);
                setCompletedBooks(completed);
            }
        } catch (error) {
            console.error('Failed to load reading data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleTogglePause = (book: ReadingHistory) => {
        setProcessing(book.id);
        router.post('/reading', {
            google_book_id: book.google_book_id,
            title: book.title,
            authors: book.authors,
            thumbnail: book.thumbnail,
            total_pages: book.total_pages,
            action: book.is_currently_reading ? 'pause' : 'start',
            current_page: book.current_page,
            percent_read: book.percent_read,
        }, {
            onSuccess: () => {
                loadData();
                setProcessing(null);
            },
            onError: () => setProcessing(null),
        });
    };

    const handleMarkComplete = (book: ReadingHistory) => {
        setProcessing(book.id);
        router.post('/reading', {
            google_book_id: book.google_book_id,
            title: book.title,
            authors: book.authors,
            thumbnail: book.thumbnail,
            total_pages: book.total_pages,
            action: 'complete',
            current_page: book.total_pages || 100,
            percent_read: 100,
        }, {
            onSuccess: () => {
                loadData();
                setProcessing(null);
            },
            onError: () => setProcessing(null),
        });
    };

    const handleRemove = (id: number) => {
        router.delete(`/reading/${id}`, {
            preserveScroll: true,
            onSuccess: () => {
                setCurrentBooks(currentBooks.filter(b => b.id !== id));
                setCompletedBooks(completedBooks.filter(b => b.id !== id));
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

    const displayBooks = activeTab === 'reading' ? currentBooks : completedBooks;

    return (
        <>
            <Head title="Sedang Dibaca - Pojok Baca" />

            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                        <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                        <h1 className="font-serif text-2xl font-bold text-foreground">Sedang Dibaca</h1>
                        <p className="text-sm text-muted-foreground">
                            {currentBooks.length} sedang dibaca, {completedBooks.length} selesai
                        </p>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex gap-2 rounded-xl bg-secondary p-1">
                    <button
                        onClick={() => setActiveTab('reading')}
                        className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                            activeTab === 'reading'
                                ? 'bg-card text-foreground shadow-sm'
                                : 'text-muted-foreground hover:text-foreground'
                        }`}
                    >
                        <BookOpen className="h-4 w-4" />
                        Sedang Dibaca ({currentBooks.length})
                    </button>
                    <button
                        onClick={() => setActiveTab('completed')}
                        className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                            activeTab === 'completed'
                                ? 'bg-card text-foreground shadow-sm'
                                : 'text-muted-foreground hover:text-foreground'
                        }`}
                    >
                        <CheckCircle className="h-4 w-4" />
                        Selesai ({completedBooks.length})
                    </button>
                </div>

                {/* Content */}
                {loading ? (
                    <LoadingSkeleton count={6} variant="list" />
                ) : displayBooks.length > 0 ? (
                    <div className="space-y-3">
                        {displayBooks.map((book) => (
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
                                        <div className="mt-2 flex items-center gap-3">
                                            <div className="flex-1">
                                                <div className="mb-1 flex justify-between text-xs">
                                                    <span className="text-muted-foreground">
                                                        {book.current_page || 0} / {book.total_pages || '?'} halaman
                                                    </span>
                                                    <span className="font-medium text-primary">
                                                        {Math.round(book.percent_read)}%
                                                    </span>
                                                </div>
                                                <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                                                    <div
                                                        className="h-full rounded-full bg-primary transition-all"
                                                        style={{ width: `${book.percent_read}%` }}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                        <p className="mt-1 text-xs text-muted-foreground">
                                            {book.completed_at
                                                ? `Selesai pada ${formatDate(book.completed_at)}`
                                                : `Mulai baca ${formatDate(book.started_at)}`}
                                        </p>
                                    </div>
                                </a>

                                {/* Actions */}
                                <div className="absolute right-4 top-1/2 flex -translate-y-1/2 gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                                    {book.is_currently_reading && (
                                        <>
                                            <button
                                                onClick={() => handleMarkComplete(book)}
                                                disabled={processing === book.id}
                                                className="rounded-lg bg-primary p-2 text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
                                                title="Tandai selesai"
                                            >
                                                <CheckCircle className="h-4 w-4" />
                                            </button>
                                            <button
                                                onClick={() => handleTogglePause(book)}
                                                disabled={processing === book.id}
                                                className="rounded-lg bg-secondary p-2 text-secondary-foreground transition-colors hover:bg-secondary/80 disabled:opacity-50"
                                                title={book.is_currently_reading ? 'Pause' : 'Lanjut baca'}
                                            >
                                                <Pause className="h-4 w-4" />
                                            </button>
                                        </>
                                    )}
                                    {!book.is_currently_reading && !book.completed_at && (
                                        <button
                                            onClick={() => handleTogglePause(book)}
                                            disabled={processing === book.id}
                                            className="rounded-lg bg-secondary p-2 text-secondary-foreground transition-colors hover:bg-secondary/80 disabled:opacity-50"
                                            title="Lanjut baca"
                                        >
                                            <Play className="h-4 w-4" />
                                        </button>
                                    )}
                                    <button
                                        onClick={() => handleRemove(book.id)}
                                        className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                                        title="Hapus"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <EmptyState
                        icon="book"
                        title={activeTab === 'reading' ? 'Tidak ada buku sedang dibaca' : 'Belum ada buku selesai'}
                        description={activeTab === 'reading'
                            ? 'Mulai baca buku dari halaman detail buku'
                            : 'Buku yang sudah selesai dibaca akan muncul di sini'}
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