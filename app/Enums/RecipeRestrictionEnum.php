<?php

namespace App\Enums;

enum RecipeRestrictionEnum: string
{
    case GlutenFree = 'gluten_free';
    case DairyFree = 'dairy_free';
}
