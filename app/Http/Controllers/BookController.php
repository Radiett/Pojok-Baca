<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class BookController extends Controller
{
    /**
     * Search books from Open Library API
     */
    public function search(Request $request)
    {
        $query = $request->get('q', '');
        $page = $request->get('page', 1);
        $limit = 20;

        if (empty($query)) {
            return response()->json([
                'items' => [],
                'totalItems' => 0,
            ]);
        }

        $offset = ($page - 1) * $limit;
        $cacheKey = "books_search_" . md5("{$query}_{$offset}");

        // Check cache first (cache for 1 hour)
        $cached = Cache::get($cacheKey);
        if ($cached) {
            return response()->json($cached);
        }

        try {
            $response = Http::timeout(15)
                ->get('https://openlibrary.org/search.json', [
                    'q' => $query,
                    'limit' => $limit,
                    'offset' => $offset,
                ]);

            if ($response->failed()) {
                Log::error('Open Library API failed', [
                    'status' => $response->status(),
                    'query' => $query,
                ]);
                throw new \Exception('API request failed');
            }

            $data = $response->json();
            $docs = $data['docs'] ?? [];

            // Normalize the data
            $items = collect($docs)->map(function ($doc) {
                $coverId = $doc['cover_i'] ?? null;
                $thumbnail = $coverId
                    ? "https://covers.openlibrary.org/b/id/{$coverId}-M.jpg"
                    : null;

                // Strip /works/ prefix - use just the OL ID
                $key = $doc['key'] ?? '';
                $bookId = preg_replace('#^/works/#', '', $key);

                return [
                    'id' => $bookId,
                    'title' => $doc['title'] ?? 'Untitled',
                    'authors' => implode(', ', $doc['author_name'] ?? ['Unknown Author']),
                    'publisher' => $doc['publisher'][0] ?? null,
                    'publishedDate' => $doc['first_publish_year'] ?? null,
                    'description' => null,
                    'pageCount' => $doc['number_of_pages_median'] ?? null,
                    'categories' => array_slice($doc['subject'] ?? [], 0, 5),
                    'thumbnail' => $thumbnail,
                    'smallThumbnail' => $coverId
                        ? "https://covers.openlibrary.org/b/id/{$coverId}-S.jpg"
                        : null,
                    'language' => implode(', ', $doc['language'] ?? ['en']),
                    'averageRating' => $doc['ratings_average'] ?? null,
                    'ratingsCount' => $doc['ratings_count'] ?? null,
                ];
            });

            $result = [
                'items' => $items,
                'totalItems' => $data['numFound'] ?? 0,
                'page' => (int) $page,
                'maxResults' => $limit,
            ];

            // Cache for 1 hour
            Cache::put($cacheKey, $result, now()->addHour());

            return response()->json($result);
        } catch (\Exception $e) {
            Log::error('Open Library Error: ' . $e->getMessage());
            return response()->json([
                'items' => [],
                'totalItems' => 0,
                'error' => $e->getMessage(),
            ], 200);
        }
    }

    /**
     * Get book details from Open Library API
     */
    public function show(string $id)
    {
        // Clean the ID - Open Library uses /works/OLid format or just OLid
        // e.g., /works/OL12345W or OL12345W
        $workId = ltrim($id, '/'); // Remove leading slash if any
        $cacheKey = "book_detail_{$workId}";

        $cached = Cache::get($cacheKey);
        if ($cached) {
            return response()->json($cached);
        }

        try {
            // Get work details
            $workResponse = Http::timeout(15)
                ->get("https://openlibrary.org/works/{$workId}.json");

            if ($workResponse->failed()) {
                return response()->json(['error' => 'Book not found'], 404);
            }

            $work = $workResponse->json();

            // Get author details
            $authors = ['Unknown Author'];
            $authorNames = [];
            $authorKeys = $work['authors'] ?? [];

            if (!empty($authorKeys)) {
                foreach (array_slice($authorKeys, 0, 3) as $authorRef) {
                    if (isset($authorRef['author']['key'])) {
                        $authorData = Http::timeout(5)
                            ->get("https://openlibrary.org{$authorRef['author']['key']}.json")
                            ->json();
                        if (isset($authorData['name'])) {
                            $authorNames[] = $authorData['name'];
                        }
                    }
                }
            }

            if (!empty($authorNames)) {
                $authors = $authorNames;
            }

            // Get cover
            $coverId = $work['covers'][0] ?? null;
            $thumbnail = $coverId
                ? "https://covers.openlibrary.org/b/id/{$coverId}-M.jpg"
                : null;
            $largeThumbnail = $coverId
                ? "https://covers.openlibrary.org/b/id/{$coverId}-L.jpg"
                : null;

            $book = [
                'id' => $workId,
                'title' => $work['title'] ?? 'Untitled',
                'authors' => $authors,
                'authorString' => implode(', ', $authors),
                'publisher' => null,
                'publishedDate' => $work['first_publish_date'] ?? null,
                'description' => is_string($work['description'] ?? null)
                    ? $work['description']
                    : ($work['description']['value'] ?? null),
                'pageCount' => $work['number_of_pages'] ?? null,
                'categories' => array_slice($work['subjects'] ?? [], 0, 10),
                'thumbnail' => $thumbnail,
                'smallThumbnail' => $coverId
                    ? "https://covers.openlibrary.org/b/id/{$coverId}-S.jpg"
                    : null,
                'largeThumbnail' => $largeThumbnail,
                'language' => 'en',
                'previewLink' => "https://openlibrary.org/works/{$workId}",
                'infoLink' => "https://openlibrary.org/works/{$workId}",
                'averageRating' => null,
                'ratingsCount' => null,
                'readingModes' => null,
                'pdfAccess' => false,
                'epubAccess' => false,
            ];

            Cache::put($cacheKey, $book, now()->addHour());

            return response()->json($book);
        } catch (\Exception $e) {
            Log::error('Open Library Book Detail Error: ' . $e->getMessage());
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }
}
