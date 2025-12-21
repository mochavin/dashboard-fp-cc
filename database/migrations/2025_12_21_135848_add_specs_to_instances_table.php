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
        Schema::table('instances', function (Blueprint $table) {
            $table->string('plan')->nullable()->after('name');
            $table->decimal('cpu', 8, 2)->nullable()->after('plan');
            $table->integer('memory')->nullable()->after('cpu');
            $table->integer('storage')->nullable()->after('memory');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('instances', function (Blueprint $table) {
            $table->dropColumn(['plan', 'cpu', 'memory', 'storage']);
        });
    }
};
