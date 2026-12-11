import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\RecipeGenerationController::status
* @see app/Http/Controllers/RecipeGenerationController.php:82
* @route '/recipes/generations/{generationId}/status'
*/
export const status = (args: { generationId: string | number } | [generationId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: status.url(args, options),
    method: 'get',
})

status.definition = {
    methods: ["get","head"],
    url: '/recipes/generations/{generationId}/status',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\RecipeGenerationController::status
* @see app/Http/Controllers/RecipeGenerationController.php:82
* @route '/recipes/generations/{generationId}/status'
*/
status.url = (args: { generationId: string | number } | [generationId: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { generationId: args }
    }

    if (Array.isArray(args)) {
        args = {
            generationId: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        generationId: args.generationId,
    }

    return status.definition.url
            .replace('{generationId}', parsedArgs.generationId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\RecipeGenerationController::status
* @see app/Http/Controllers/RecipeGenerationController.php:82
* @route '/recipes/generations/{generationId}/status'
*/
status.get = (args: { generationId: string | number } | [generationId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: status.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\RecipeGenerationController::status
* @see app/Http/Controllers/RecipeGenerationController.php:82
* @route '/recipes/generations/{generationId}/status'
*/
status.head = (args: { generationId: string | number } | [generationId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: status.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\RecipeGenerationController::status
* @see app/Http/Controllers/RecipeGenerationController.php:82
* @route '/recipes/generations/{generationId}/status'
*/
const statusForm = (args: { generationId: string | number } | [generationId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: status.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\RecipeGenerationController::status
* @see app/Http/Controllers/RecipeGenerationController.php:82
* @route '/recipes/generations/{generationId}/status'
*/
statusForm.get = (args: { generationId: string | number } | [generationId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: status.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\RecipeGenerationController::status
* @see app/Http/Controllers/RecipeGenerationController.php:82
* @route '/recipes/generations/{generationId}/status'
*/
statusForm.head = (args: { generationId: string | number } | [generationId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: status.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

status.form = statusForm

const generation = {
    status: Object.assign(status, status),
}

export default generation