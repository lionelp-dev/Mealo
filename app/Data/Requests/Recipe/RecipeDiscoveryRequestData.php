<?php

namespace App\Data\Requests\Recipe;

use App\Enums\MealTimeEnum;
use Illuminate\Validation\Rule;
use Spatie\LaravelData\Data;

class RecipeDiscoveryRequestData extends Data
{
    /**
     * @param  list<string>  $meal_times
     * @param  list<string>  $styles
     */
    public function __construct(
        public ?string $prompt = null,
        public array $meal_times = [],
        public ?string $diet = null,
        public array $styles = [],
        public ?string $effort = null,
    ) {}

    /**
     * @return array<string, mixed>
     */
    public static function rules(): array
    {
        return [
            'prompt' => 'nullable|string|max:5000',
            'diet' => 'nullable|string|max:5000',
            'styles' => 'sometimes|array|list|max:6',
            'styles.*' => 'string|max:5000|distinct',
            'effort' => 'nullable|string|max:5000',
            'meal_times' => 'sometimes|array|list|max:4',
            'meal_times.*' => ['string', Rule::in(MealTimeEnum::values()), 'distinct'],
        ];
    }
}
