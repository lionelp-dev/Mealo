<?php

namespace App\Concerns;

use RuntimeException;

trait DecodesRecipeImages
{
    private function decodeRecipeImage(string $base64): string
    {
        $contents = base64_decode($base64, true);

        if ($contents === false || $contents === '') {
            throw new RuntimeException('Invalid or empty Base64 recipe image.');
        }

        if (strlen($contents) > 5 * 1024 * 1024) {
            throw new RuntimeException('Generated image exceeds 5MB limit.');
        }

        return $contents;
    }
}
