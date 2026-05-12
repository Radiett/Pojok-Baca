<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Favorite;
use App\Models\Bookmark;
use App\Models\ReadingHistory;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AdminController extends Controller
{
    /**
     * Display the admin dashboard.
     */
    public function index(Request $request)
    {
        $stats = [
            'total_users' => User::count(),
            'total_admins' => User::where('role', 'admin')->count(),
            'total_regular_users' => User::where('role', 'user')->count(),
            'total_favorites' => Favorite::count(),
            'total_bookmarks' => Bookmark::count(),
            'total_reading_histories' => ReadingHistory::count(),
            'currently_reading' => ReadingHistory::where('is_currently_reading', true)->count(),
            'completed_reads' => ReadingHistory::whereNotNull('completed_at')->count(),
            'new_users_this_week' => User::where('created_at', '>=', now()->startOfWeek())->count(),
        ];

        $recentUsers = User::orderBy('created_at', 'desc')
            ->limit(10)
            ->get(['id', 'name', 'email', 'role', 'created_at']);

        $popularBooks = Favorite::select('google_book_id', 'title', 'thumbnail')
            ->selectRaw('COUNT(*) as favorite_count')
            ->groupBy('google_book_id', 'title', 'thumbnail')
            ->orderByDesc('favorite_count')
            ->limit(10)
            ->get();

        return Inertia::render('admin/Dashboard', [
            'stats' => $stats,
            'recentUsers' => $recentUsers,
            'popularBooks' => $popularBooks,
        ]);
    }

    /**
     * Display a listing of users.
     */
    public function usersIndex(Request $request)
    {
        $search = $request->get('search', '');
        $role = $request->get('role', '');
        $sortBy = $request->get('sortBy', 'created_at');
        $sortDir = $request->get('sortDir', 'desc');

        $query = User::query();

        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%");
            });
        }

        if ($role) {
            $query->where('role', $role);
        }

        $users = $query->orderBy($sortBy, $sortDir)->paginate(15);

        return response()->json($users);
    }

    /**
     * Display the users page.
     */
    public function usersPage(Request $request)
    {
        return Inertia::render('admin/Users', [
            'users' => User::orderBy('created_at', 'desc')->paginate(15),
        ]);
    }

    /**
     * Get user details.
     */
    public function userShow(Request $request, string $id)
    {
        $user = User::with([
            'favorites' => function ($q) {
                $q->orderBy('created_at', 'desc')->limit(10);
            },
            'bookmarks' => function ($q) {
                $q->orderBy('last_read_at', 'desc')->limit(10);
            },
            'readingHistories' => function ($q) {
                $q->orderBy('last_read_at', 'desc')->limit(10);
            },
        ])->findOrFail($id);

        $stats = [
            'total_favorites' => $user->favorites()->count(),
            'total_bookmarks' => $user->bookmarks()->count(),
            'books_read' => $user->readingHistories()->whereNotNull('completed_at')->count(),
            'books_reading' => $user->readingHistories()->where('is_currently_reading', true)->count(),
        ];

        return response()->json([
            'user' => $user,
            'stats' => $stats,
        ]);
    }

    /**
     * Update user role.
     */
    public function userUpdateRole(Request $request, string $id)
    {
        $validated = $request->validate([
            'role' => 'required|in:user,admin',
        ]);

        $user = User::findOrFail($id);

        // Prevent self-demotion
        if ($user->id === $request->user()->id) {
            return response()->json(['message' => 'Tidak dapat mengubah role sendiri'], 403);
        }

        $user->update(['role' => $validated['role']]);

        return response()->json(['message' => 'Role berhasil diupdate', 'user' => $user]);
    }

    /**
     * Delete a user.
     */
    public function userDestroy(Request $request, string $id)
    {
        $user = User::findOrFail($id);

        // Prevent self-deletion
        if ($user->id === $request->user()->id) {
            return response()->json(['message' => 'Tidak dapat menghapus akun sendiri'], 403);
        }

        // Prevent deletion of other admins
        if ($user->isAdmin() && !$request->user()->isAdmin()) {
            return response()->json(['message' => 'Tidak memiliki izin untuk menghapus admin'], 403);
        }

        $user->delete();

        return response()->json(['message' => 'User berhasil dihapus']);
    }

    /**
     * Get admin statistics.
     */
    public function stats()
    {
        $stats = [
            'total_users' => User::count(),
            'total_admins' => User::where('role', 'admin')->count(),
            'total_regular_users' => User::where('role', 'user')->count(),
            'total_favorites' => Favorite::count(),
            'total_bookmarks' => Bookmark::count(),
            'total_reading_histories' => ReadingHistory::count(),
            'currently_reading' => ReadingHistory::where('is_currently_reading', true)->count(),
            'completed_reads' => ReadingHistory::whereNotNull('completed_at')->count(),
            'new_users_this_week' => User::where('created_at', '>=', now()->startOfWeek())->count(),
            'new_users_this_month' => User::where('created_at', '>=', now()->startOfMonth())->count(),
        ];

        return response()->json($stats);
    }
}