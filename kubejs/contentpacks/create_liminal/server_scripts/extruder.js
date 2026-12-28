ServerEvents.recipes((event) => {
    event
        .custom({
            type: 'create_mechanical_extruder:extruding',
            ingredients: [
                { fluid: 'minecraft:lava', amount: 1000 },
                { fluid: 'minecraft:water', amount: 1000 },
            ],
            catalyst: { item: 'minecraft:magma_block' },
            result: { item: 'minecraft:stone' },
        })
        .id('kubejs:create_liminal/extruding/stone');

    event
        .custom({
            type: 'create_mechanical_extruder:extruding',
            ingredients: [
                { fluid: 'minecraft:lava', amount: 1000 },
                { item: 'botania:alchemy_catalyst' },
            ],
            catalyst: { item: 'minecraft:sculk' },
            result: { item: 'create:veridium' },
        })
        .id('kubejs:create_liminal/extruding/veridium');

    event
        .custom({
            type: 'create_mechanical_extruder:extruding',
            ingredients: [
                { fluid: 'minecraft:lava', amount: 1000 },
                { item: 'botania:alchemy_catalyst' },
            ],
            catalyst: { item: 'kubejs:porous_stone' },
            result: { item: 'create:asurine' },
        })
        .id('kubejs:create_liminal/extruding/asurine');

    event
        .custom({
            type: 'create_mechanical_extruder:extruding',
            ingredients: [
                { fluid: 'minecraft:lava', amount: 1000 },
                { item: 'botania:alchemy_catalyst' },
            ],
            catalyst: { item: 'kubejs:red_carpet' },
            result: { item: 'create:crimsite' },
        })
        .id('kubejs:create_liminal/extruding/crimsite');

    event
        .custom({
            type: 'create_mechanical_extruder:extruding',
            ingredients: [
                { fluid: 'minecraft:lava', amount: 1000 },
                { item: 'minecraft:prismarine' },
            ],
            catalyst: { item: 'kubejs:pool_tiles' },
            result: { item: 'minecraft:lapis_lazuli' },
        })
        .id('kubejs:create_liminal/extruding/lapis_lazuli');

    let wallpapervariants = [
        'stripped_wallpaper',
        'stripped_wallpaper6_perm',
        'stripped_wallpaper4_perm',
        'stripped_wallpaper6',
        'stripped_wallpaper4',
        'stripped_wallpaper5_perm',
        'stripped_wallpaper5',
        'stripped_wallpaper7_perm',
        'stripped_wallpaper3_perm',
        'stripped_wallpaper3',
        'stripped_wallpaper_perm',
        'stripped_wallpaper2',
        'stripped_wallpaper7',
        'stripped_wallpaper2_perm',
    ];

    let wpid = 0;

    for (var wp of wallpapervariants) {
        event
            .custom({
                type: 'create_mechanical_extruder:extruding',
                ingredients: [
                    { fluid: 'minecraft:lava', amount: 1000 },
                    { item: `kubejs:${wp}` },
                ],
                result: { item: 'thermal:rubber' },
            })
            .id(`kubejs:create_liminal/extruding/rubber${wpid}`);
        wpid++;
    }

    let gptv = ['pool_tiles_golden', 'pool_tiles_golden_half'];

    let gptid = 0;

    for (var gp of gptv) {
        event
            .custom({
                type: 'create_mechanical_extruder:extruding',
                ingredients: [
                    { fluid: 'minecraft:lava', amount: 1000 },
                    { item: 'botania:alchemy_catalyst' },
                ],
                catalyst: { item: `kubejs:${gp}` },
                result: { item: 'kubejs:pool_tile_golden' },
            })
            .id(`kubejs:create_liminal/extruding/gpt${gptid}`);
        gptid++;
    }

    let bov = [
        'missing_tiles_half_perm',
        'missing_tiles_half',
        'missing_tiles_empty',
        'missing_tiles_empty_perm',
    ];

    let boid = 0;

    for (var bo of bov) {
        event
            .custom({
                type: 'create_mechanical_extruder:extruding',
                ingredients: [
                    { fluid: 'minecraft:lava', amount: 1000 },
                    { fluid: 'minecraft:water', amount: 1000 },
                ],
                catalyst: { item: `kubejs:${bo}` },
                result: { item: 'immersiveengineering:raw_aluminum' },
            })
            .id(`kubejs:create_liminal/extruding/bo${boid}`);
        boid++;
    }

    event
        .custom({
            type: 'create_mechanical_extruder:extruding',
            ingredients: [
                { fluid: 'create_bic_bit:frying_oil', amount: 1000 },
                { item: 'refurbished_furniture:light_stove' },
            ],
            catalyst: { item: 'kubejs:drain' },
            result: {
                item: 'refurbished_furniture:light_toaster',
                chance: 0.15,
            },
            requiredBonks: 3,
        })
        .id('kubejs:create_liminal/extruding/light_toaster');
});
