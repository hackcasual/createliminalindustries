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

ServerEvents.afterRecipes((event) => {
    let old = [];
    event.forEachRecipe({ type: 'eidolon:ritual_brazier_summoning' }, (r) => {
        let id = r.getOrCreateId().toString();
        let json = r.asRecipe().toString();
        if (
            id != 'create_liminal:summon_blaze' &&
            json.indexOf('"entity":"minecraft:blaze"') >= 0
        )
            old.push(id);
    });
    old.forEach((id) => event.remove({ id: id }));
});
