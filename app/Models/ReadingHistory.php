<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ReadingHistory extends Model
{
    protected $fillable = [
        'user_id',
        'google_book_id',
        'title',
        'authors',
        'thumbnail',
        'current_page',
        'total_pages',
        'percent_read',
        'is_currently_reading',
        'started_at',
        'last_read_at',
        'completed_at',
    ];

    protected $casts = [
        'current_page' => 'integer',
        'total_pages' => 'integer',
        'percent_read' => 'double',
        'is_currently_reading' => 'boolean',
        'started_at' => 'datetime',
        'last_read_at' => 'datetime',
        'completed_at' => 'datetime',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function scopeCurrentlyReading($query)
    {
        return $query->where('is_currently_reading', true);
    }

    public function scopeCompleted($query)
    {
        return $query->whereNotNull('completed_at');
    }

    public function markAsCompleted(): void
    {
        $this->update([
            'is_currently_reading' => false,
            'completed_at' => now(),
        ]);
    }

    public function updateProgress(int $page, float $percent): void
    {
        $this->update([
            'current_page' => $page,
            'percent_read' => min($percent, 100),
            'last_read_at' => now(),
        ]);
    }
}
