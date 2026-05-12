interface LoadingSkeletonProps {
    count?: number;
    variant?: 'book-card' | 'list' | 'detail';
}

export function BookCardSkeleton() {
    return (
        <div className="animate-pulse rounded-xl bg-card">
            <div className="aspect-[2/3] bg-secondary" />
            <div className="p-4">
                <div className="mb-2 h-4 w-3/4 rounded bg-secondary" />
                <div className="h-3 w-1/2 rounded bg-secondary" />
            </div>
        </div>
    );
}

export function BookListSkeleton() {
    return (
        <div className="flex animate-pulse gap-4 rounded-xl bg-card p-4">
            <div className="h-24 w-16 rounded bg-secondary" />
            <div className="flex flex-1 flex-col justify-center">
                <div className="mb-2 h-4 w-3/4 rounded bg-secondary" />
                <div className="mb-1 h-3 w-1/2 rounded bg-secondary" />
                <div className="h-3 w-1/3 rounded bg-secondary" />
            </div>
        </div>
    );
}

export function BookDetailSkeleton() {
    return (
        <div className="animate-pulse space-y-6">
            <div className="flex gap-8">
                <div className="h-64 w-44 rounded-lg bg-secondary" />
                <div className="flex-1 space-y-4">
                    <div className="h-8 w-3/4 rounded bg-secondary" />
                    <div className="h-4 w-1/2 rounded bg-secondary" />
                    <div className="h-4 w-1/3 rounded bg-secondary" />
                    <div className="flex gap-2">
                        <div className="h-10 w-24 rounded-lg bg-secondary" />
                        <div className="h-10 w-24 rounded-lg bg-secondary" />
                    </div>
                </div>
            </div>
            <div className="space-y-2">
                <div className="h-4 w-full rounded bg-secondary" />
                <div className="h-4 w-full rounded bg-secondary" />
                <div className="h-4 w-3/4 rounded bg-secondary" />
            </div>
        </div>
    );
}

export default function LoadingSkeleton({ count = 6, variant = 'book-card' }: LoadingSkeletonProps) {
    if (variant === 'list') {
        return (
            <div className="space-y-3">
                {[...Array(count)].map((_, i) => (
                    <BookListSkeleton key={i} />
                ))}
            </div>
        );
    }

    if (variant === 'detail') {
        return <BookDetailSkeleton />;
    }

    return (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {[...Array(count)].map((_, i) => (
                <BookCardSkeleton key={i} />
            ))}
        </div>
    );
}