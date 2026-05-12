<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('reading_histories', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('google_book_id');
            $table->string('title');
            $table->string('authors')->nullable();
            $table->string('thumbnail')->nullable();
            $table->integer('current_page')->default(0);
            $table->integer('total_pages')->nullable();
            $table->double('percent_read', 5, 2)->default(0);
            $table->boolean('is_currently_reading')->default(false);
            $table->timestamp('started_at')->useCurrent();
            $table->timestamp('last_read_at')->nullable();
            $table->timestamp('completed_at')->nullable();
            $table->timestamp('created_at')->useCurrent();
            $table->timestamp('updated_at')->nullable();

            $table->unique(['user_id', 'google_book_id']);
            $table->index('user_id');
            $table->index('is_currently_reading');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('reading_histories');
    }
};
