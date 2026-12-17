<?php

namespace App\Clients\Ai;

use Illuminate\Http\Client\Response;
use Illuminate\Support\Facades\Http;

final class RecipesGenerationClient
{
    /** @param  array<string, mixed>  $payload */
    public function generate(array $payload): Response
    {
        return Http::ai()
            ->timeout(180)
            ->post('/recipes/generate', $payload);
    }
}
