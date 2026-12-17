<?php

namespace App\Http\Middleware;

use App\Services\TraceExternalCall;
use GuzzleHttp\Promise\Create;
use GuzzleHttp\Promise\PromiseInterface;
use Psr\Http\Message\RequestInterface;
use Psr\Http\Message\ResponseInterface;
use Throwable;

final readonly class TraceExternalCallMiddleware
{
    public function __construct(private TraceExternalCall $trace) {}

    /**
     * @param  callable(RequestInterface, array<array-key, mixed>): PromiseInterface  $handler
     * @return callable(RequestInterface, array<array-key, mixed>): PromiseInterface
     */
    public function __invoke(callable $handler): callable
    {
        return function (RequestInterface $request, array $options) use ($handler): PromiseInterface {
            $startedAt = hrtime(true);
            $context = [
                'service' => $request->getUri()->getHost(),
                'method' => $request->getMethod(),
                'path' => $request->getUri()->getPath(),
            ];

            try {
                $promise = $handler($request, $options);
            } catch (Throwable $exception) {
                $this->trace->failed($context, $startedAt, $exception);

                throw $exception;
            }

            return $promise->then(
                function (ResponseInterface $response) use ($context, $startedAt): ResponseInterface {
                    $this->trace->completed($context, $startedAt, $response->getStatusCode());

                    return $response;
                },
                function (mixed $reason) use ($context, $startedAt): PromiseInterface {
                    $this->trace->failed($context, $startedAt, $reason);

                    return Create::rejectionFor($reason);
                },
            );
        };
    }
}
