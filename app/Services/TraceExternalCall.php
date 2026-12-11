<?php

namespace App\Services;

use Illuminate\Http\Client\Response;
use Illuminate\Support\Facades\Log;
use Throwable;

class TraceExternalCall
{
    /**
     * @template T
     *
     * @param  callable(): T  $execute
     * @return T
     */
    public function trace(string $service, string $operation, callable $execute): mixed
    {
        $startedAt = hrtime(true);

        try {
            $result = $execute();
            $status = $result instanceof Response ? $result->status() : null;
            $context = [
                'service' => $service,
                'operation' => $operation,
                'status' => $status,
                'durationMs' => (int) round((hrtime(true) - $startedAt) / 1_000_000),
            ];

            if ($status !== null && $status >= 400) {
                Log::warning('External call completed', $context);
            } else {
                Log::info('External call completed', $context);
            }

            return $result;
        } catch (Throwable $exception) {
            Log::warning('External call failed', [
                'service' => $service,
                'operation' => $operation,
                'error' => $exception::class,
                'durationMs' => (int) round((hrtime(true) - $startedAt) / 1_000_000),
            ]);

            throw $exception;
        }
    }
}
