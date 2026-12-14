// More hacky recipes

ServerEvents.recipes((event) => {
    event.recipes.farmersdelight
        .cutting('kubejs:concrete_piece', '#minecraft:pickaxes', [
            Item.of('minecraft:flint').withChance(0.2),
            Item.of('create:andesite_alloy').withChance(0.2),
        ])
        .id('create_liminal:cutting/concrete_piece');

    // Need a non-alloy kiln source for lava
    event
        .shaped(
            // TODO: update the name/graphic to something like bucket o' flint
            'kubejs:heated_concrete',
            [
                //prettier-ignore
                'CFC',
                'CFC',
                'CCC',
            ],
            {
                F: 'supplementaries:flint_block',
                C: 'minecraft:clay_ball',
            },
        )
        .id('kubejs:create_rework/heated_concrete_manual_only');

    // Early game access to limesand
    event.recipes.create
        .milling('tfmg:limesand', 'kubejs:porcelain_shard')
        .id('kubejs:create_rework/limesand_from_porcelain');
});

ServerEvents.afterRecipes((event) => {
    let removed = event.remove({
        type: 'farmersdelight:cutting',
        input: 'kubejs:concrete_piece',
        output: 'minecraft:flint',
        not: { mod: 'create_liminal' },
    });
});
