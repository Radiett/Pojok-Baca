<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\BookmarkController;
use App\Http\Controllers\BookController;
use App\Http\Controllers\FavoriteController;
use App\Http\Controllers\ReadingController;
use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;
use Inertia\Inertia;

// Public routes
Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

// Auth routes (handled by Fortify views)
Route::middleware('guest')->group(function () {
    Route::get('/login', function () {
        return Inertia::render('auth/Login');
    })->name('login');

    Route::get('/register', function () {
        return Inertia::render('auth/Register');
    })->name('register');
});

// Authenticated routes
Route::middleware(['auth'])->group(function () {
    // Home/Dashboard
    Route::get('/home', function () {
        return Inertia::render('Home');
    })->name('home.user');

    // Book routes (Google Books API proxy)
    Route::prefix('books')->group(function () {
        Route::get('/search', [BookController::class, 'search'])->name('books.search');
        Route::get('/{id}', [BookController::class, 'show'])->name('books.show');
    });

    // Favorites
    Route::prefix('favorites')->group(function () {
        Route::get('/', [FavoriteController::class, 'index'])->name('favorites.index');
        Route::post('/', [FavoriteController::class, 'store'])->name('favorites.store');
        Route::delete('/{id}', [FavoriteController::class, 'destroy'])->name('favorites.destroy');
        Route::get('/check', [FavoriteController::class, 'check'])->name('favorites.check');
    });

    // Bookmarks
    Route::prefix('bookmarks')->group(function () {
        Route::get('/', [BookmarkController::class, 'index'])->name('bookmarks.index');
        Route::post('/', [BookmarkController::class, 'store'])->name('bookmarks.store');
        Route::patch('/{id}', [BookmarkController::class, 'update'])->name('bookmarks.update');
        Route::delete('/{id}', [BookmarkController::class, 'destroy'])->name('bookmarks.destroy');
    });

    // Reading History
    Route::prefix('reading')->group(function () {
        Route::get('/', [ReadingController::class, 'index'])->name('reading.index');
        Route::post('/', [ReadingController::class, 'store'])->name('reading.store');
        Route::get('/{googleBookId}', [ReadingController::class, 'show'])->name('reading.show');
        Route::delete('/{id}', [ReadingController::class, 'destroy'])->name('reading.destroy');
    });

    // User pages
    Route::get('/search', function () {
        return Inertia::render('Search');
    })->name('search');

    Route::get('/book/{id}', function ($id) {
        return Inertia::render('BookDetail', ['bookId' => $id]);
    })->name('book.detail');

    Route::get('/favorites', function () {
        return Inertia::render('Favorites');
    })->name('favorites.page');

    Route::get('/bookmarks', function () {
        return Inertia::render('Bookmarks');
    })->name('bookmarks.page');

    Route::get('/currently-reading', function () {
        return Inertia::render('CurrentlyReading');
    })->name('currently-reading');

    Route::get('/profile', function () {
        return Inertia::render('Profile');
    })->name('profile');

    // Admin routes
    Route::middleware('admin')->prefix('admin')->group(function () {
        Route::get('/dashboard', [AdminController::class, 'index'])->name('admin.dashboard');
        Route::get('/users', [AdminController::class, 'usersPage'])->name('admin.users');
        Route::get('/users/list', [AdminController::class, 'usersIndex'])->name('admin.users.list');
        Route::get('/users/{id}', [AdminController::class, 'userShow'])->name('admin.users.show');
        Route::patch('/users/{id}/role', [AdminController::class, 'userUpdateRole'])->name('admin.users.role');
        Route::delete('/users/{id}', [AdminController::class, 'userDestroy'])->name('admin.users.destroy');
        Route::get('/stats', [AdminController::class, 'stats'])->name('admin.stats');
    });
});

require __DIR__.'/settings.php';