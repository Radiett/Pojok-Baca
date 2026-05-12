export interface Book {
    id: string;
    title: string;
    authors: string;
    authorString?: string;
    publisher?: string;
    publishedDate?: string;
    description?: string;
    pageCount?: number;
    categories: string[];
    thumbnail?: string;
    smallThumbnail?: string;
    largeThumbnail?: string;
    language?: string;
    previewLink?: string;
    infoLink?: string;
    averageRating?: number;
    ratingsCount?: number;
    industryIdentifiers?: Array<{
        type: string;
        identifier: string;
    }>;
    maturityRating?: string;
    readingModes?: {
        text: boolean;
        image: boolean;
    };
    pdfAccess?: boolean;
    epubAccess?: boolean;
}

export interface BookSearchResult {
    id: string;
    title: string;
    authors: string;
    publisher?: string;
    publishedDate?: string;
    description?: string;
    pageCount?: number;
    categories: string[];
    thumbnail?: string;
    smallThumbnail?: string;
    language?: string;
    previewLink?: string;
    infoLink?: string;
    averageRating?: number;
    ratingsCount?: number;
}

export interface Favorite {
    id: number;
    user_id: number;
    google_book_id: string;
    title: string;
    authors?: string;
    thumbnail?: string;
    description?: string;
    page_count?: number;
    created_at: string;
}

export interface Bookmark {
    id: number;
    user_id: number;
    google_book_id: string;
    title: string;
    authors?: string;
    thumbnail?: string;
    chapter?: string;
    page_position?: number;
    percent_read: number;
    last_read_at?: string;
    created_at: string;
    updated_at?: string;
}

export interface ReadingHistory {
    id: number;
    user_id: number;
    google_book_id: string;
    title: string;
    authors?: string;
    thumbnail?: string;
    current_page: number;
    total_pages?: number;
    percent_read: number;
    is_currently_reading: boolean;
    started_at: string;
    last_read_at?: string;
    completed_at?: string;
    created_at: string;
    updated_at?: string;
}

export interface UserStats {
    total_favorites: number;
    total_bookmarks: number;
    books_read: number;
    books_reading: number;
}

export interface AdminStats {
    total_users: number;
    total_admins: number;
    total_regular_users: number;
    total_favorites: number;
    total_bookmarks: number;
    total_reading_histories: number;
    currently_reading: number;
    completed_reads: number;
    new_users_this_week: number;
    new_users_this_month?: number;
}