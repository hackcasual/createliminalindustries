// Create: Dragons Plus locks the recipe list, so need to make removals here

ForgeEvents.onEvent(
    'plus.dragons.createdragonsplus.common.recipe.UpdateRecipesEvent',
    (event) => {
        // Since this is using CDP's update event, need to refer to the recipes
        // by their ID (from advanced info in JEI)

        let removalList = [
            'farmersdelight:kjs/3ujrg00j1ae7nwhfa9hqan83z', // Old only flint cutting of concrete pieces
            'create:kjs/8bz70az501qsbr1n9qtx8p001', // Remove the saltpeter recipe so that TFMG's limesand one works
            'eidolon:kjs/5zxh6p78micp66yyux26je4cu', // hot steel based blaze summoning
            'minecraft:kjs/reality_frame', // AE2 recipes for reality frame components
            'minecraft:kjs/reality_controller',
            'create_mechanical_extruder:extruding/stone',
        ];

        for (const id of removalList) {
            event.getRecipe(id).ifPresent((r) => event.removeRecipe(r));
        }
    },
);
