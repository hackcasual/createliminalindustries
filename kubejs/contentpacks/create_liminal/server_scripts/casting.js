// Keep tinkers as the tech that handles casting

ServerEvents.recipes((event) => {
    let swap = (oldId, json) => {
        event.remove({ id: oldId });
        event
            .custom(json)
            .id('kubejs:create_liminal/' + oldId.replace(':', '/'));
    };

    // Don't use TFMGs casting basin
    event.remove({ id: 'tfmg:crafting/kinetics/casting_basin' });
    event.remove({ type: 'tfmg:casting' });

    let blast = (oldId, ingredient, steel, slag, gas, hotAir, time) =>
        swap(oldId, {
            type: 'tfmg:industrial_blasting',
            hotAirUsage: hotAir,
            processingTime: time,
            ingredients: [ingredient, { tag: 'tfmg:flux' }],
            results: [
                { fluid: 'tconstruct:molten_steel', amount: steel },
                { fluid: 'tfmg:molten_slag', amount: slag },
                { fluid: 'tfmg:furnace_gas', amount: gas },
            ],
        });

    // Need to support ingot iron to bootstrap
    blast(
        'tfmg:industrial_blasting/steel',
        { item: 'create:crushed_raw_iron' },
        90,
        144,
        200,
        20,
        75,
    );
    blast(
        'tfmg:industrial_blasting/steel_from_dust',
        { tag: 'forge:ingots/iron' },
        90,
        144,
        20,
        20,
        75,
    );

    let table = (id, cast, fluid, amount, result, cooling) => {
        event
            .custom({
                type: 'tconstruct:casting_table',
                cast: { tag: 'tconstruct:casts/multi_use/' + cast },
                fluid: { fluid: fluid, amount: amount },
                result: { item: result },
                cooling_time: cooling,
            })
            .id('kubejs:create_liminal/casting/' + id + '_gold_cast');
        event
            .custom({
                type: 'tconstruct:casting_table',
                cast: { tag: 'tconstruct:casts/single_use/' + cast },
                cast_consumed: true,
                fluid: { fluid: fluid, amount: amount },
                result: { item: result },
                cooling_time: cooling,
            })
            .id('kubejs:create_liminal/casting/' + id + '_sand_cast');
    };
    table(
        'silicon_ingot',
        'ingot',
        'tfmg:liquid_silicon',
        40,
        'tfmg:silicon_ingot',
        60,
    );
    table(
        'plastic_sheet',
        'ingot',
        'tfmg:molten_plastic',
        90,
        'tfmg:plastic_sheet',
        60,
    );
    table(
        'ie_slag',
        'ingot',
        'tfmg:molten_slag',
        250,
        'immersiveengineering:slag',
        60,
    );
});
