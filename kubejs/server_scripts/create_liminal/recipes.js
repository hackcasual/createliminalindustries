// Miscellanious recipes that don't have a better home atm

ServerEvents.recipes((event) => {
    // Garden cloche right now is the main growing option, with planned substrate to replace insolator
    // Replace the lightbulb with one from PG, and use a tfmg pipe

    event
        .shaped(
            'immersiveengineering:cloche',
            [
                //prettier-ignore
                'GLG',
                'G G',
                'WPW',
            ],
            {
                G: '#forge:glass',
                L: 'powergrid:growth_lamp',
                W: '#forge:treated_wood',
                P: 'tfmg:cast_iron_pipe',
            },
        )
        .id('immersiveengineering:crafting/cloche');

    // Need a way to get pewter without the alloy kiln
    event.recipes
        .createMixing('eidolon:pewter_ingot', [
            'minecraft:iron_ingot',
            '2x thermal:lead_ingot',
        ])
        .heatLevel('LOWHEATED2');
});
