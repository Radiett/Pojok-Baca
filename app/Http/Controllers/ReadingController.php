<?php

namespace App\Http\Controllers;

use App\Models\ReadingHistory;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Redirect;

class ReadingController extends Controller
{
    /**
     * Display a listing of the user's currently reading books.
     */
    public function index(Request $request)
    {
        $type = $request->get('type', 'current'); // 'current', 'completed', 'all'

        $query = $request->user()->readingHistories()->orderBy('last_read_at', 'desc');

        if ($type === 'current') {
            $histories = $query->where('is_currently_reading', true)->get();
        } elseif ($type === 'completed') {
            $histories = $query->whereNotNull('completed_at')->get();
        } else {
            $histories = $query->get();
        }

        return response()->json($histories);
    }

    /**
     * Store or update reading history.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'google_book_id' => 'required|string',
            'title' => 'required|string|max:500',
            'authors' => 'nullable|string|max:500',
            'thumbnail' => 'nullable|string',
            'current_page' => 'nullable|integer|min:0',
            'total_pages' => 'nullable|integer|min:1',
            'percent_read' => 'nullable|numeric|min:0|max:100',
            'action' => 'nullable|string|in:start,update,complete,pause',
        ]);

        $action = $validated['action'] ?? 'update';

        $history = ReadingHistory::where('user_id', $request->user()->id)
            ->where('google_book_id', $validated['google_book_id'])
            ->first();

        if (!$history) {
            // Create new reading history
            $history = ReadingHistory::create([
                'user_id' => $request->user()->id,
                'google_book_id' => $validated['google_book_id'],
                'title' => $validated['title'],
                'authors' => $validated['authors'] ?? null,
                'thumbnail' => $validated['thumbnail'] ?? null,
                'current_page' => $validated['current_page'] ?? 0,
                'total_pages' => $validated['total_pages'] ?? null,
                'percent_read' => $validated['percent_read'] ?? 0,
                'is_currently_reading' => $action !== 'pause',
                'started_at' => now(),
                'last_read_at' => now(),
                'completed_at' => $action === 'complete' ? now() : null,
            ]);

            $message = $action === 'complete' ? 'Buku ditandai selesai' : 'Mulai membaca buku';
            return Redirect::back()->with('success', $message);
        }

        // Update existing
        $updateData = [
            'last_read_at' => now(),
        ];

        if (isset($validated['current_page'])) {
            $updateData['current_page'] = $validated['current_page'];
        }

        if (isset($validated['percent_read'])) {
            $updateData['percent_read'] = min($validated['percent_read'], 100);
        }

        if (isset($validated['total_pages'])) {
            $updateData['total_pages'] = $validated['total_pages'];
        }

        switch ($action) {
            case 'start':
                $updateData['is_currently_reading'] = true;
                $updateData['started_at'] = $history->started_at ?? now();
                break;
            case 'complete':
                $updateData['is_currently_reading'] = false;
                $updateData['completed_at'] = now();
                $updateData['percent_read'] = 100;
                break;
            case 'pause':
                $updateData['is_currently_reading'] = false;
                break;
            case 'update':
            default:
                $updateData['is_currently_reading'] = true;
                break;
        }

        $history->update($updateData);

        $message = match($action) {
            'start' => 'Lanjut membaca',
            'complete' => 'Selamat! Buku selesai dibaca',
            'pause' => 'Buku di-pause',
            default => 'Progress diperbarui'
        };

        return Redirect::back()->with('success', $message);
    }

    /**
     * Get specific book reading status.
     */
    public function show(Request $request, string $googleBookId)
    {
        $history = ReadingHistory::where('user_id', $request->user()->id)
            ->where('google_book_id', $googleBookId)
            ->first();

        return response()->json([
            'reading' => $history,
            'isReading' => $history?->is_currently_reading ?? false,
            'hasRead' => $history?->completed_at !== null,
        ]);
    }

    /**
     * Remove reading history.
     */
    public function destroy(Request $request, string $id)
    {
        $history = ReadingHistory::where('id', $id)
            ->where('user_id', $request->user()->id)
            ->first();

        if (!$history) {
            return Redirect::back()->with('error', 'Riwayat tidak ditemukan');
        }

        $history->delete();

        return Redirect::back()->with('success', 'Riwayat berhasil dihapus');
    }
}