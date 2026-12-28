ServerEvents.recipes((event) => {
    event
        .custom({
            type: 'eidolon:ritual_brazier_summoning',
            reagent: [{ item: 'minecraft:charcoal' }],
            pedestalItems: [
                { item: 'eidolon:lesser_soul_gem' },
                { item: 'eidolon:lesser_soul_gem' },
                { item: 'immersiveengineering:heavy_engineering' },
                { item: 'minecraft:magma_block' },
            ],
            focusItems: [],
            output: { entity: 'minecraft:blaze' },
        })
        .id('create_liminal:summon_blaze');
});
