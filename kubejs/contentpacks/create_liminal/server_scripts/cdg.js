// Create: Diesel Engine general recipes

ServerEvents.recipes((event) => {
    event.replaceInput(
        { id: 'createdieselgenerators:crafting/diesel_engine' },
        '#forge:storage_blocks/brass',
        'tfmg:steel_casing',
    );
});
