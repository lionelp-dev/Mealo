<?php

namespace Tests\Feature\Recipe;

test('recipe prefill requires a valid prompt even when message content is present', function (array $input) {
    $this->actingAs($this->user)
        ->post(route('recipes.generate-preview'), $input + [
            'message' => ['content' => 'Une soupe de légumes'],
        ])
        ->assertSessionHasErrors('prompt');
})->with([
    'missing prompt' => [[]],
    'short prompt' => [['prompt' => 'soup']],
    'long prompt' => [['prompt' => str_repeat('a', 5001)]],
]);
