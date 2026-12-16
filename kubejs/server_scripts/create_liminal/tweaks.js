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
        .id('kubejs:create_liminal/limesand_from_porcelain');

    // With lime grinding to limesand now, give another route for nitrate
    event
        .custom({
            type: 'create:crushing',
            ingredients: [{ tag: 'forge:sandstone/colorless' }],
            results: [{ item: 'tfmg:nitrate_dust', chance: 0.2 }],
        })
        .id('kubejs:create_liminal/nitrate_dust_grinding');
});
