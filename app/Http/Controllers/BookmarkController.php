<?php

namespace App\Http\Controllers;

use App\Models\Bookmark;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BookmarkController extends Controller
{
    /**
     * Display a listing of the user's bookmarks.
     */
    public function index(Request $request)
    {
        $bookmarks = $request->user()
            ->bookmarks()
            ->orderBy('last_read_at', 'desc')
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($bookmarks);
    }

    /**
     * Store a newly created bookmark.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'google_book_id' => 'required|string',
            'title' => 'required|string|max:500',
            'authors' => 'nullable|string|max:500',
            'thumbnail' => 'nullable|string',
            'chapter' => 'nullable|string|max:255',
            'page_position' => 'nullable|integer|min:0',
            'percent_read' => 'nullable|numeric|min:0|max:100',
        ]);

        // Check if bookmark already exists for this book
        $existing = Bookmark::where('user_id', $request->user()->id)
            ->where('google_book_id', $validated['google_book_id'])
            ->first();

        if ($existing) {
            // Update existing bookmark instead
            $existing->update([
                'chapter' => $validated['chapter'] ?? $existing->chapter,
                'page_position' => $validated['page_position'] ?? $existing->page_position,
                'percent_read' => $validated['percent_read'] ?? $existing->percent_read,
                'last_read_at' => now(),
            ]);

            return response()->json(['message' => 'Bookmark diupdate', 'bookmark' => $existing->fresh()], 200);
        }

        $bookmark = Bookmark::create([
            'user_id' => $request->user()->id,
            'google_book_id' => $validated['google_book_id'],
            'title' => $validated['title'],
            'authors' => $validated['authors'] ?? null,
            'thumbnail' => $validated['thumbnail'] ?? null,
            'chapter' => $validated['chapter'] ?? null,
            'page_position' => $validated['page_position'] ?? null,
            'percent_read' => $validated['percent_read'] ?? 0,
            'last_read_at' => now(),
        ]);

        return response()->json(['message' => 'Bookmark berhasil dibuat', 'bookmark' => $bookmark], 201);
    }

    /**
     * Update the specified bookmark.
     */
    public function update(Request $request, string $id)
    {
        $bookmark = Bookmark::where('id', $id)
            ->where('user_id', $request->user()->id)
            ->first();

        if (!$bookmark) {
            return response()->json(['message' => 'Bookmark tidak ditemukan'], 404);
        }

        $validated = $request->validate([
            'chapter' => 'nullable|string|max:255',
            'page_position' => 'nullable|integer|min:0',
            'percent_read' => 'nullable|numeric|min:0|max:100',
        ]);

        $bookmark->update(array_merge($validated, ['last_read_at' => now()]));

        return response()->json(['message' => 'Bookmark diupdate', 'bookmark' => $bookmark->fresh()]);
    }

    /**
     * Remove the specified bookmark.
     */
    public function destroy(Request $request, string $id)
    {
        $bookmark = Bookmark::where('id', $id)
            ->where('user_id', $request->user()->id)
            ->first();

        if (!$bookmark) {
            return response()->json(['message' => 'Bookmark tidak ditemukan'], 404);
        }

        $bookmark->delete();

        return response()->json(['message' => 'Bookmark berhasil dihapus']);
    }
}