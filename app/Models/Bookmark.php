<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Bookmark extends Model
{
    protected $fillable = [
        'user_id',
        'google_book_id',
        'title',
        'authors',
        'thumbnail',
        'chapter',
        'page_position',
        'percent_read',
        'last_read_at',
    ];

    protected $casts = [
        'page_position' => 'integer',
        'percent_read' => 'double',
        'last_read_at' => 'datetime',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
