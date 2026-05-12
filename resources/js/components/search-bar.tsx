import { useState, useCallback } from 'react';
import { Search, X } from 'lucide-react';

interface SearchBarProps {
    initialValue?: string;
    placeholder?: string;
    onSearch?: (query: string) => void;
    autoFocus?: boolean;
}

export default function SearchBar({
    initialValue = '',
    placeholder = 'Cari buku...',
    onSearch,
    autoFocus = false,
}: SearchBarProps) {
    const [query, setQuery] = useState(initialValue);

    const handleSubmit = useCallback(
        (e: React.FormEvent) => {
            e.preventDefault();
            if (query.trim() && onSearch) {
                onSearch(query.trim());
            }
        },
        [query, onSearch]
    );

    const handleClear = () => {
        setQuery('');
        if (onSearch) {
            onSearch('');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="relative w-full">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={placeholder}
                autoFocus={autoFocus}
                className="h-12 w-full rounded-xl border-2 border-border bg-card py-3 pl-12 pr-12 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            {query && (
                <button
                    type="button"
                    onClick={handleClear}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                >
                    <X className="h-5 w-5" />
                </button>
            )}
        </form>
    );
}