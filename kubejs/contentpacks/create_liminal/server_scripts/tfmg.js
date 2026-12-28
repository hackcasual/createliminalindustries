// TFMG recipes
ServerEvents.recipes((event) => {
    let swap = (oldId, json) => {
        event.remove({ id: oldId });
        event
            .custom(json)
            .id('kubejs:create_liminal/' + oldId.replace(':', '/'));
    };
    // Coke oven is the first required block, since creosote is needed for treated wood
    event
        .shaped(
            '2x tfmg:coke_oven',
            [
                //prettier-ignore
                ' S ',
                'SCS',
                ' S ',
            ],
            {
                S: 'kubejs:scrap',
                C: 'minecraft:clay',
            },
        )
        .id('kubejs:create_liminal/coke_oven_from_scrap');

    // Make cast iron prety cheap early game
    event
        .shaped(
            '4x tfmg:cast_iron_ingot',
            [
                //prettier-ignore
                'IC',
                'CC',
            ],
            {
                I: '#forge:ingots/iron',
                C: 'minecraft:charcoal',
            },
        )
        .id('kubejs:create_liminal/cast_iron_ingot');

    // Use a very similar recipe to IEs furnace bricks for TFMGs
    event.remove({ id: 'tfmg:crafting/kinetics/fireproof_bricks' });
    event
        .shaped(
            '2x tfmg:fireproof_bricks',
            [
                //prettier-ignore
                'NB',
                'BN',
            ],
            {
                B: 'kubejs:concrete_brick',
                N: 'minecraft:nether_brick',
            },
        )
        .id('kubejs:create_liminal/fireproof_bricks');

    // Make the industrial mixer (needed for early game sculk scrubbing via centrifuge cheaper)
    event.remove({ id: 'tfmg:crafting/kinetics/industrial_mixer' });
    event
        .shaped('tfmg:industrial_mixer', ['S', 'H', 'C'], {
            S: 'create:shaft',
            H: 'tfmg:heavy_machinery_casing',
            C: 'tfmg:large_steel_cogwheel',
        })
        .id('kubejs:create_rework/industrial_mixer');

    // Phenolic resin. Doesn't require the catalyst. Could add it as a physical ingredient and also return it
    event
        .custom({
            type: 'tfmg:vat_machine_recipe',
            allowedVatTypes: [
                'tfmg:cast_iron_vat',
                'tfmg:steel_vat',
                'tfmg:firebrick_lined_vat',
            ],
            heatRequirement: 'heated',
            ingredients: [
                { fluidTag: 'forge:ethanol', amount: 250 },
                { fluidTag: 'forge:creosote', amount: 250 },
            ],
            machines: ['tfmg:mixing'],
            minSize: 4,
            results: [
                { fluid: 'immersiveengineering:phenolic_resin', amount: 250 },
            ],
        })
        .id('kubejs:create_liminal/vat/phenolic_resin');

    swap('create:crushing/raw_aluminum', {
        type: 'create:crushing',
        ingredients: [{ tag: 'forge:raw_materials/aluminum' }],
        processingTime: 400,
        results: [{ item: 'tfmg:bauxite_powder' }],
    });

    // Sculk scrubbing via centrifuge
    event
        .custom({
            type: 'tfmg:vat_machine_recipe',
            allowedVatTypes: [
                'tfmg:cast_iron_vat',
                'tfmg:steel_vat',
                'tfmg:firebrick_lined_vat',
            ],
            ingredients: [{ item: 'kubejs:sculked_sculk_scrubber' }],
            machines: ['tfmg:centrifuge'],
            minSize: 1,
            processingTime: 3600, // 3 min, same as the old IE Blast Furnace recipe
            results: [
                { item: 'kubejs:sculk_scrubber' },
                { item: 'minecraft:echo_shard' },
            ],
        })
        .id('kubejs:create_liminal/vat/sculk_scrubber');

    // Keep the output fluids, creosote and CO2 minimal. Even a 2x2 coking oven produces
    // more than enough
    let coking = (id, input, result, ticks) =>
        event
            .custom({
                type: 'tfmg:coking',
                ingredients: [input],
                processingTime: ticks,
                results: [
                    { item: result },
                    { fluid: 'tfmg:creosote', amount: 1 },
                    { fluid: 'tfmg:carbon_dioxide', amount: 1 },
                ],
            })
            .id('kubejs:create_liminal/coking/' + id);

    coking(
        'furniture_to_charcoal_block',
        { tag: 'backrooms:wooden_furniture' },
        'thermal:charcoal_block',
        250,
    );
    coking(
        'charcoal_to_coke',
        { tag: 'forge:charcoal' },
        'tfmg:coal_coke',
        250,
    );
    coking(
        'charcoal_block_to_coke_block',
        { tag: 'forge:storage_blocks/charcoal' },
        'tfmg:coal_coke_block',
        2250,
    );
    coking(
        'coal_block_to_coke_block',
        { tag: 'forge:storage_blocks/coal' },
        'tfmg:coal_coke_block',
        2250,
    );
    coking(
        'uncanny_shroom_to_tiny_charcoal',
        { item: 'kubejs:uncanny_shroom' },
        'actuallyadditions:tiny_charcoal',
        50,
    ); // IE: no creosote; keep it small
    coking(
        'slag_to_rich_slag',
        { item: 'thermal:slag' },
        'thermal:rich_slag',
        250,
    );
    swap('tfmg:vat_machine_recipe/arc_furnace_steel', {
        type: 'tfmg:vat_machine_recipe',
        allowedVatTypes: ['tfmg:firebrick_lined_vat'],
        ingredients: [
            { item: 'create:crushed_raw_iron' },
            { tag: 'tfmg:flux' },
            { tag: 'forge:dusts/coal_coke' },
        ],
        machines: [
            'tfmg:graphite_electrode',
            'tfmg:graphite_electrode',
            'tfmg:graphite_electrode',
        ],
        minSize: 9,
        processingTime: 20,
        results: [
            { item: 'tfmg:coal_coke_dust', chance: 0.9 },
            { fluid: 'tconstruct:molten_steel', amount: 90 },
            { fluid: 'tfmg:molten_slag', amount: 288 },
        ],
    });

    // Just remove C&A's recipe, the base one takes the right tags
    event.remove({ id: 'createaddition:filling/treated_wood_planks' });

    event
        .custom({
            type: 'create:item_application',
            ingredients: [
                { item: 'immersiveengineering:treated_wood_horizontal' },
                { tag: 'forge:ingots/steel' },
            ],
            results: [{ item: 'tfmg:steel_casing' }],
        })
        .id('kubejs:create_liminal/ieplanks/steelcase');

    // Switch to tags for the plates in the steel mechanism
    swap('tfmg:sequenced_assembly/steel_mechanism', {
        type: 'create:sequenced_assembly',
        ingredient: { tag: 'forge:plates/steel' },
        loops: 2,
        results: [
            { item: 'tfmg:steel_mechanism', count: 1, chance: 120.0 },
            { item: 'minecraft:compass', count: 1, chance: 4.0 },
            { item: 'immersiveengineering:ingot_steel', count: 1, chance: 4.0 },
        ],
        sequence: [
            {
                type: 'create:deploying',
                ingredients: [
                    { item: 'tfmg:unfinished_steel_mechanism' },
                    { item: 'tfmg:steel_cogwheel' },
                ],
                results: [{ item: 'tfmg:unfinished_steel_mechanism' }],
            },
            {
                type: 'create:deploying',
                ingredients: [
                    { item: 'tfmg:unfinished_steel_mechanism' },
                    { tag: 'forge:plates/nickel' },
                ],
                results: [{ item: 'tfmg:unfinished_steel_mechanism' }],
            },
            {
                type: 'create:deploying',
                ingredients: [
                    { item: 'tfmg:unfinished_steel_mechanism' },
                    { item: 'tfmg:large_steel_cogwheel' },
                ],
                results: [{ item: 'tfmg:unfinished_steel_mechanism' }],
            },
            {
                type: 'create:deploying',
                ingredients: [
                    { item: 'tfmg:unfinished_steel_mechanism' },
                    { tag: 'forge:plates/lead' },
                ],
                results: [{ item: 'tfmg:unfinished_steel_mechanism' }],
            },
            {
                type: 'create:deploying',
                ingredients: [
                    { item: 'tfmg:unfinished_steel_mechanism' },
                    { item: 'tfmg:screw' },
                ],
                results: [{ item: 'tfmg:unfinished_steel_mechanism' }],
            },
            {
                type: 'create:deploying',
                ingredients: [
                    { item: 'tfmg:unfinished_steel_mechanism' },
                    { item: 'tfmg:screwdriver' },
                ],
                results: [{ item: 'tfmg:unfinished_steel_mechanism' }],
            },
        ],
        transitionalItem: { item: 'tfmg:unfinished_steel_mechanism' },
    });

    // Use thermal's crude oil for now as the input to TFMG
    swap('tfmg:distillation/crude_oil', {
        type: 'tfmg:distillation',
        ingredients: [{ amount: 340, fluid: 'thermal:crude_oil', nbt: {} }],
        results: [
            { amount: 120, fluid: 'tfmg:heavy_oil' },
            { amount: 60, fluid: 'tfmg:diesel' },
            { amount: 30, fluid: 'tfmg:kerosene' },
            { amount: 10, fluid: 'tfmg:naphtha' },
            { amount: 60, fluid: 'tfmg:gasoline' },
            { amount: 60, fluid: 'tfmg:lpg' },
        ],
    });
    swap('tfmg:distillation/crude_oil_no_naphtha', {
        type: 'tfmg:distillation',
        ingredients: [{ amount: 330, fluid: 'thermal:crude_oil', nbt: {} }],
        results: [
            { amount: 120, fluid: 'tfmg:heavy_oil' },
            { amount: 60, fluid: 'tfmg:diesel' },
            { amount: 30, fluid: 'tfmg:kerosene' },
            { amount: 60, fluid: 'tfmg:gasoline' },
            { amount: 60, fluid: 'tfmg:lpg' },
        ],
    });
    swap('tfmg:distillation/crude_oil_light_distillation', {
        type: 'tfmg:distillation',
        ingredients: [{ amount: 200, fluid: 'thermal:crude_oil', nbt: {} }],
        results: [
            { amount: 150, fluid: 'tfmg:heavy_oil' },
            { amount: 45, fluid: 'tfmg:diesel' },
            { amount: 5, fluid: 'tfmg:gasoline' },
        ],
    });

    swap('tfmg:vat_machine_recipe/sulfuric_acid', {
        type: 'tfmg:vat_machine_recipe',
        allowedVatTypes: [
            'tfmg:cast_iron_vat',
            'tfmg:steel_vat',
            'tfmg:firebrick_lined_vat',
        ],
        ingredients: [
            { tag: 'forge:dusts/sulfur' },
            { tag: 'forge:dusts/sulfur' },
            { tag: 'forge:dusts/sulfur' },
            { tag: 'forge:dusts/saltpeter' },
            { amount: 1000, fluid: 'minecraft:water' },
        ],
        processingTime: 10,
        results: [{ amount: 1000, fluid: 'tfmg:sulfuric_acid' }],
    });

    event
        .custom({
            type: 'tfmg:vat_machine_recipe',
            allowedVatTypes: ['tfmg:firebrick_lined_vat'],
            ingredients: [
                { tag: 'forge:ingots/lead' },
                { item: 'actuallyadditions:empowered_enori_crystal' },
                { tag: 'forge:nuggets/terrasteel' },
                { item: 'enderio:confusing_powder' },
            ],
            machines: [
                'tfmg:graphite_electrode',
                'tfmg:graphite_electrode',
                'tfmg:graphite_electrode',
            ],
            minSize: 9,
            processingTime: 20,
            results: [
                { item: 'kubejs:reality_alloy', count: 3 },
                { fluid: 'tfmg:molten_slag', amount: 288 },
            ],
        })
        .id('kubejs:create_liminal/vat/reality_alloy');
});

// Add the coke to the coke tag
ServerEvents.tags('item', (event) => {
    event.add('forge:coal_coke', 'tfmg:coal_coke');
    event.add('forge:dusts/saltpeter', 'tfmg:nitrate_dust');
});
