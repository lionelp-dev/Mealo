<?php

namespace App\Clients\OpenRouter;

use Illuminate\Http\Client\Response;
use Illuminate\Support\Facades\Http;

final class ImageGenerationClient
{
    public function generate(string $prompt): Response
    {
        return Http::openRouter()
            ->timeout(60)
            ->post('images/generations', [
                'model' => config('ai.providers.openrouter.models.image.default'),
                'prompt' => $prompt,
                'n' => 1,
                'size' => '1024x640',
                'quality' => 'low',
                'output_format' => 'jpeg',
                'output_compression' => 75,
            ]);
    }
}
