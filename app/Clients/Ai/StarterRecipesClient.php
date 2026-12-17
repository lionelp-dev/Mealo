<?php

namespace App\Clients\Ai;

use Illuminate\Http\Client\Response;
use Illuminate\Support\Facades\Http;

final class StarterRecipesClient
{
    /** @param  array<string, mixed>  $payload */
    public function generate(array $payload): Response
    {
        return Http::ai()
            ->timeout(90)
            ->post('/internal/recipes/generate', $payload);
    }
}
