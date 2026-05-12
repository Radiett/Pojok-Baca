import { BookOpen, Bookmark, Heart, Search } from 'lucide-react';

interface EmptyStateProps {
    icon?: 'book' | 'bookmark' | 'heart' | 'search';
    title: string;
    description: string;
    action?: {
        label: string;
        onClick: () => void;
    };
}

const icons = {
    book: BookOpen,
    bookmark: Bookmark,
    heart: Heart,
    search: Search,
};

export default function EmptyState({ icon = 'book', title, description, action }: EmptyStateProps) {
    const Icon = icons[icon];

    return (
        <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="mb-4 rounded-full bg-secondary p-4">
                <Icon className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="font-serif text-lg font-semibold text-foreground">{title}</h3>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">{description}</p>
            {action && (
                <button
                    onClick={action.onClick}
                    className="mt-6 rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                    {action.label}
                </button>
            )}
        </div>
    );
}