<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Context;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Symfony\Component\HttpFoundation\Response;

class RequestJournal
{
    /**
     * @param  Closure(Request): Response  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $startedAt = hrtime(true);
        $requestId = (string) Str::uuid();
        Context::add('request_id', $requestId);
        $response = $next($request);
        $response->headers->set('X-Request-ID', $requestId);
        $status = $response->getStatusCode();
        $context = [
            'method' => $request->method(),
            'path' => $request->route() ? '/'.ltrim($request->route()->uri(), '/') : '[unmatched]',
            'status' => $status,
            'durationMs' => (int) round((hrtime(true) - $startedAt) / 1_000_000),
        ];

        if ($status >= 500) {
            Log::error('HTTP request completed', $context);
        } elseif ($status >= 400) {
            Log::warning('HTTP request completed', $context);
        } else {
            Log::info('HTTP request completed', $context);
        }

        return $response;
    }
}
