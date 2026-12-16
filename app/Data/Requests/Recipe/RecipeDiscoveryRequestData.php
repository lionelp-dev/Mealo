<?php

namespace App\Data\Requests\Recipe;

use App\Enums\MealTimeEnum;
use App\Enums\RecipeDietEnum;
use App\Enums\RecipeRestrictionEnum;
use Illuminate\Validation\Rule;
use Spatie\LaravelData\Data;

class RecipeDiscoveryRequestData extends Data
{
    /** @var list<string> */
    public array $restrictions = [];

    /**
     * @param  list<string>  $meal_times
     * @param  list<string>  $restrictions
     * @param  list<string>  $styles
     */
    public function __construct(
        public ?string $prompt = null,
        public array $meal_times = [],
        public ?string $diet = null,
        public array $styles = [],
        public ?string $effort = null,
        array $restrictions = [],
    ) {
        $this->restrictions = $restrictions;
    }

    /**
     * @param  array<string, mixed>  $properties
     * @return array<string, mixed>
     */
    public static function prepareForPipeline(array $properties): array
    {
        $diet = $properties['diet'] ?? null;
        if (! is_string($diet)) {
            return $properties;
        }

        $preferences = self::normalizeDiet($diet);
        if ($preferences['restrictions'] !== []) {
            if (array_key_exists('restrictions', $properties)) {
                return $properties;
            }
            $properties['restrictions'] = $preferences['restrictions'];
        }
        $properties['diet'] = $preferences['diet'];

        return $properties;
    }

    /** @return array{diet: ?string, restrictions: list<string>} */
    private static function normalizeDiet(?string $diet): array
    {
        return match ($diet) {
            'Végétarien' => ['diet' => RecipeDietEnum::Vegetarian->value, 'restrictions' => []],
            'Végan' => ['diet' => RecipeDietEnum::Vegan->value, 'restrictions' => []],
            'Sans gluten' => ['diet' => null, 'restrictions' => [RecipeRestrictionEnum::GlutenFree->value]],
            'Sans produits laitiers' => ['diet' => null, 'restrictions' => [RecipeRestrictionEnum::DairyFree->value]],
            default => ['diet' => $diet, 'restrictions' => []],
        };
    }

    /** @return array{diet: ?string, restrictions: list<string>} */
    public function foodPreferences(): array
    {
        // Queued jobs may predate the separate restrictions field.
        $preferences = self::normalizeDiet($this->diet ?? null);
        if ($preferences['restrictions'] === []) {
            $preferences['restrictions'] = $this->restrictions;
        }

        return $preferences;
    }

    /**
     * @return array<string, mixed>
     */
    public static function rules(): array
    {
        return [
            'prompt' => 'nullable|string|max:5000',
            'diet' => ['nullable', 'string', Rule::enum(RecipeDietEnum::class)],
            'restrictions' => 'sometimes|array|list|max:2',
            'restrictions.*' => ['string', 'distinct', Rule::enum(RecipeRestrictionEnum::class)],
            'styles' => 'sometimes|array|list|max:6',
            'styles.*' => 'string|max:5000|distinct',
            'effort' => 'nullable|string|max:5000',
            'meal_times' => 'sometimes|array|list|max:4',
            'meal_times.*' => ['string', Rule::in(MealTimeEnum::values()), 'distinct'],
        ];
    }
}
