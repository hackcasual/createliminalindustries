// More hacky recipes

ServerEvents.recipes((event) => {
    event.recipes.farmersdelight
        .cutting('kubejs:concrete_piece', '#minecraft:pickaxes', [
            Item.of('minecraft:flint').withChance(0.2),
            Item.of('create:andesite_alloy').withChance(0.2),
        ])
        .id('create_liminal:cutting/concrete_piece');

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
