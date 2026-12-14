// More hacky recipes

ServerEvents.recipes((event) => {
    event.recipes.farmersdelight
        .cutting('kubejs:concrete_piece', '#minecraft:pickaxes', [
            Item.of('minecraft:flint').withChance(0.2),
            Item.of('create:andesite_alloy').withChance(0.2),
        ])
        .id('create_liminal:cutting/concrete_piece');
});

ServerEvents.afterRecipes((event) => {
    let removed = event.remove({
        type: 'farmersdelight:cutting',
        input: 'kubejs:concrete_piece',
        output: 'minecraft:flint',
        not: { mod: 'create_liminal' },
    });
});
