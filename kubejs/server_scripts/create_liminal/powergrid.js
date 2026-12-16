// Power Grid based recipes

ServerEvents.recipes((event) => {
    let swap = (oldId, json) => {
        event.remove({ id: oldId });
        event
            .custom(json)
            .id('kubejs:create_liminal/' + oldId.replace(':', '/'));
    };

    event.shapeless(
        Item.of('powergrid:insulated_copper_wire'), // arg 1: output
        ['#forge:wires/copper', 'thermal:cured_rubber'],
    );

    event
        .custom({
            type: 'powergrid:magnetization',
            ingredients: [{ item: 'kubejs:carpet_dust' }],
            results: [{ item: 'enderio:confusing_powder', chance: 0.1 }],
        })
        .id('kubejs:magnetization/confusing_powder');

    // Use PG's resistor instead of TFMGs, which is nickel heavy

    swap('tfmg:sequenced_assembly/unfinished_circuit_board', {
        type: 'create:sequenced_assembly',
        ingredient: { item: 'tfmg:etched_circuit_board' },
        loops: 4,
        results: [{ item: 'tfmg:circuit_board' }],
        sequence: [
            {
                type: 'create:deploying',
                ingredients: [
                    { item: 'tfmg:unfinished_circuit_board' },
                    { item: 'tfmg:capacitor_item' },
                ],
                results: [{ item: 'tfmg:unfinished_circuit_board' }],
            },
            {
                type: 'create:deploying',
                ingredients: [
                    { item: 'tfmg:unfinished_circuit_board' },
                    { item: 'powergrid:resistor' },
                ],
                results: [{ item: 'tfmg:unfinished_circuit_board' }],
            },
            {
                type: 'create:deploying',
                ingredients: [
                    { item: 'tfmg:unfinished_circuit_board' },
                    { item: 'tfmg:transistor_item' },
                ],
                results: [{ item: 'tfmg:unfinished_circuit_board' }],
            },
            {
                type: 'create:deploying',
                ingredients: [
                    { item: 'tfmg:unfinished_circuit_board' },
                    { item: 'powergrid:resistor' },
                ],
                results: [{ item: 'tfmg:unfinished_circuit_board' }],
            },
        ],
        transitionalItem: { item: 'tfmg:unfinished_circuit_board' },
    });
});
