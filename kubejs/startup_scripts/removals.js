// Create: Dragons Plus locks the recipe list, so need to make removals here

ForgeEvents.onEvent(
    'plus.dragons.createdragonsplus.common.recipe.UpdateRecipesEvent',
    (event) => {
        // Since this is using CDP's update event, need to refer to the recipes
        // by their ID (from advanced info in JEI)

        // Old only flint cutting of concrete pieces
        event
            .getRecipe('farmersdelight:kjs/3ujrg00j1ae7nwhfa9hqan83z')
            .ifPresent((r) => event.removeRecipe(r));
        // Remove the saltpeter recipe so that TFMG's limesand one works
        event
            .getRecipe('create:kjs/8bz70az501qsbr1n9qtx8p001')
            .ifPresent((r) => event.removeRecipe(r));
        // Remove the hot steel based blaze summoning
        event
            .getRecipe('eidolon:kjs/5zxh6p78micp66yyux26je4cu')
            .ifPresent((r) => event.removeRecipe(r));
    },
);
