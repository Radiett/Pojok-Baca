<?php

namespace App\Http\Controllers;

use App\Models\Favorite;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Redirect;

class FavoriteController extends Controller
{
    /**
     * Display a listing of the user's favorites.
     */
    public function index(Request $request)
    {
        $favorites = $request->user()
            ->favorites()
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($favorites);
    }

    /**
     * Store a newly created favorite.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'google_book_id' => 'required|string',
            'title' => 'required|string|max:500',
            'authors' => 'nullable|string|max:500',
            'thumbnail' => 'nullable|string',
            'description' => 'nullable|string',
            'page_count' => 'nullable|integer',
        ]);

        $existing = Favorite::where('user_id', $request->user()->id)
            ->where('google_book_id', $validated['google_book_id'])
            ->first();

        if ($existing) {
            return Redirect::back()->with('error', 'Buku sudah ada di favorit');
        }

        Favorite::create([
            'user_id' => $request->user()->id,
            'google_book_id' => $validated['google_book_id'],
            'title' => $validated['title'],
            'authors' => $validated['authors'] ?? null,
            'thumbnail' => $validated['thumbnail'] ?? null,
            'description' => $validated['description'] ?? null,
            'page_count' => $validated['page_count'] ?? null,
        ]);

        return Redirect::back()->with('success', 'Berhasil ditambahkan ke favorit');
    }

    /**
     * Remove the specified favorite.
     */
    public function destroy(Request $request, string $id)
    {
        $favorite = Favorite::where('id', $id)
            ->where('user_id', $request->user()->id)
            ->first();

        if (!$favorite) {
            return Redirect::back()->with('error', 'Favorit tidak ditemukan');
        }

        $favorite->delete();

        return Redirect::back()->with('success', 'Berhasil dihapus dari favorit');
    }

    /**
     * Check if a book is favorited by the user.
     */
    public function check(Request $request)
    {
        $googleBookId = $request->get('google_book_id');

        if (!$googleBookId) {
            return response()->json(['isFavorited' => false, 'favorite' => null]);
        }

        $favorite = Favorite::where('user_id', $request->user()->id)
            ->where('google_book_id', $googleBookId)
            ->first();

        return response()->json([
            'isFavorited' => $favorite ? true : false,
            'favorite' => $favorite,
        ]);
    }
}