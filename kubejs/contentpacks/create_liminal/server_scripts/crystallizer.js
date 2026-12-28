// Crystallizer replacements, primarily using CDGs fermenter
// Plan is to implement a later game electrode based that consumes less acid

ServerEvents.recipes((event) => {
    // Crystallizer compat

    event
        .custom({
            type: 'createdieselgenerators:bulk_fermenting',
            ingredients: [
                { fluid: 'immersiveengineering:redstone_acid', amount: 1000 },
                { tag: 'forge:dusts/quartz' },
            ],
            processingTime: 600,
            results: [{ item: 'create:rose_quartz' }],
        })
        .id('kubejs:bulk_fermenting/rose_quartz');

    event
        .custom({
            type: 'createdieselgenerators:bulk_fermenting',
            ingredients: [
                { fluid: 'immersiveengineering:redstone_acid', amount: 1000 },
                { item: 'eidolon:soul_shard' },
                { tag: 'forge:dusts/quartz' },
            ],
            processingTime: 600,
            results: [{ item: 'eidolon:lesser_soul_gem' }],
        })
        .id('kubejs:bulk_fermenting/lesser_soul_gem');

    event
        .custom({
            type: 'createdieselgenerators:bulk_fermenting',
            ingredients: [
                { fluid: 'minecraft:water', amount: 2000 },
                { item: 'ae2:certus_quartz_dust' },
            ],
            processingTime: 600,
            results: [{ item: 'ae2:certus_quartz_crystal' }],
        })
        .id('kubejs:bulk_fermenting/certus_quartz_crystal');
});
