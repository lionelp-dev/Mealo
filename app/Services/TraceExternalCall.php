<?php

namespace App\Services;

use Illuminate\Support\Facades\Log;

class TraceExternalCall
{
    /** @param  array<string, string>  $context */
    public function completed(array $context, int $startedAt, ?int $status = null): void
    {
        Log::log($status !== null && $status >= 400 ? 'warning' : 'info', 'External call completed', [
            ...$context,
            'status' => $status,
            'durationMs' => $this->duration($startedAt),
        ]);
    }

    /** @param  array<string, string>  $context */
    public function failed(array $context, int $startedAt, mixed $reason): void
    {
        Log::warning('External call failed', [
            ...$context,
            'error' => get_debug_type($reason),
            'durationMs' => $this->duration($startedAt),
        ]);
    }

    private function duration(int $startedAt): int
    {
        return (int) round((hrtime(true) - $startedAt) / 1_000_000);
    }
}
