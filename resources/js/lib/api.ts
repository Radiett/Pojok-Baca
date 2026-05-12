import type { BookSearchResult } from '@/types/book';

interface ApiResponse<T> {
    data?: T;
    error?: string;
}

// Helper to get CSRF token
const getCsrfToken = () => {
    return document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';
};

export async function searchBooks(query: string, page = 1): Promise<ApiResponse<{
    items: BookSearchResult[];
    totalItems: number;
    page: number;
    maxResults: number;
}>> {
    try {
        const url = `/books/search?q=${encodeURIComponent(query)}&page=${page}`;
        const response = await fetch(url);
        const data = await response.json();
        return { data };
    } catch (error) {
        return { error: 'Failed to search books' };
    }
}

export async function getBookDetails(id: string) {
    try {
        const response = await fetch(`/books/${id}`);
        const data = await response.json();
        return { data };
    } catch (error) {
        return { error: 'Failed to get book details' };
    }
}

export async function getFavorites(): Promise<ApiResponse<any[]>> {
    try {
        const response = await fetch('/favorites');
        const data = await response.json();
        return { data };
    } catch (error) {
        return { error: 'Failed to get favorites' };
    }
}

export async function addFavorite(book: {
    google_book_id: string;
    title: string;
    authors?: string;
    thumbnail?: string;
    description?: string;
    page_count?: number;
}): Promise<ApiResponse<any>> {
    try {
        const response = await fetch('/favorites', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRF-TOKEN': getCsrfToken(),
            },
            body: JSON.stringify(book),
        });
        const data = await response.json();
        return { data };
    } catch (error) {
        return { error: 'Failed to add favorite' };
    }
}

export async function removeFavorite(id: number): Promise<ApiResponse<any>> {
    try {
        const response = await fetch(`/favorites/${id}`, { method: 'DELETE' });
        const data = await response.json();
        return { data };
    } catch (error) {
        return { error: 'Failed to remove favorite' };
    }
}

export async function checkFavorite(googleBookId: string): Promise<ApiResponse<{ isFavorited: boolean }>> {
    try {
        const response = await fetch(`/favorites/check?google_book_id=${googleBookId}`);
        const data = await response.json();
        return { data };
    } catch (error) {
        return { error: 'Failed to check favorite' };
    }
}

export async function getBookmarks(): Promise<ApiResponse<any[]>> {
    try {
        const response = await fetch('/bookmarks');
        const data = await response.json();
        return { data };
    } catch (error) {
        return { error: 'Failed to get bookmarks' };
    }
}

export async function addBookmark(bookmark: {
    google_book_id: string;
    title: string;
    authors?: string;
    thumbnail?: string;
    chapter?: string;
    page_position?: number;
    percent_read?: number;
}): Promise<ApiResponse<any>> {
    try {
        const response = await fetch('/bookmarks', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(bookmark),
        });
        const data = await response.json();
        return { data };
    } catch (error) {
        return { error: 'Failed to add bookmark' };
    }
}

export async function updateBookmark(id: number, data: {
    chapter?: string;
    page_position?: number;
    percent_read?: number;
}): Promise<ApiResponse<any>> {
    try {
        const response = await fetch(`/bookmarks/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        const result = await response.json();
        return { data: result };
    } catch (error) {
        return { error: 'Failed to update bookmark' };
    }
}

export async function removeBookmark(id: number): Promise<ApiResponse<any>> {
    try {
        const response = await fetch(`/bookmarks/${id}`, { method: 'DELETE' });
        const data = await response.json();
        return { data };
    } catch (error) {
        return { error: 'Failed to remove bookmark' };
    }
}

export async function getCurrentlyReading(type?: 'current' | 'completed' | 'all'): Promise<ApiResponse<any[]>> {
    try {
        const url = type ? `/reading?type=${type}` : '/reading';
        const response = await fetch(url);
        const data = await response.json();
        return { data };
    } catch (error) {
        return { error: 'Failed to get reading history' };
    }
}

export async function updateReadingProgress(data: {
    google_book_id: string;
    title: string;
    authors?: string;
    thumbnail?: string;
    current_page?: number;
    total_pages?: number;
    percent_read?: number;
    action?: 'start' | 'update' | 'complete' | 'pause';
}): Promise<ApiResponse<any>> {
    try {
        const response = await fetch('/reading', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        const result = await response.json();
        return { data: result };
    } catch (error) {
        return { error: 'Failed to update reading progress' };
    }
}

export async function removeReadingHistory(id: number): Promise<ApiResponse<any>> {
    try {
        const response = await fetch(`/reading/${id}`, { method: 'DELETE' });
        const data = await response.json();
        return { data };
    } catch (error) {
        return { error: 'Failed to remove reading history' };
    }
}

export async function getAdminStats(): Promise<ApiResponse<any>> {
    try {
        const response = await fetch('/admin/stats');
        const data = await response.json();
        return { data };
    } catch (error) {
        return { error: 'Failed to get admin stats' };
    }
}

export async function getAdminUsers(params?: {
    search?: string;
    role?: string;
    sortBy?: string;
    sortDir?: string;
    page?: number;
}): Promise<ApiResponse<any>> {
    try {
        const searchParams = new URLSearchParams();
        if (params?.search) searchParams.append('search', params.search);
        if (params?.role) searchParams.append('role', params.role);
        if (params?.sortBy) searchParams.append('sortBy', params.sortBy);
        if (params?.sortDir) searchParams.append('sortDir', params.sortDir);
        if (params?.page) searchParams.append('page', params.page.toString());

        const response = await fetch(`/admin/users/list?${searchParams.toString()}`);
        const data = await response.json();
        return { data };
    } catch (error) {
        return { error: 'Failed to get users' };
    }
}

export async function updateUserRole(id: number, role: 'user' | 'admin'): Promise<ApiResponse<any>> {
    try {
        const response = await fetch(`/admin/users/${id}/role`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ role }),
        });
        const data = await response.json();
        return { data };
    } catch (error) {
        return { error: 'Failed to update user role' };
    }
}

export async function deleteUser(id: number): Promise<ApiResponse<any>> {
    try {
        const response = await fetch(`/admin/users/${id}`, { method: 'DELETE' });
        const data = await response.json();
        return { data };
    } catch (error) {
        return { error: 'Failed to delete user' };
    }
}