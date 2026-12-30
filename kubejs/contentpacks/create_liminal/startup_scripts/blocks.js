StartupEvents.registry('block', (event) => {
    // Thermal was used for the machine frame
    event
        .create('machine_core', 'cardinal')
        .displayName('Machine Core')
        .parentModel('tfmg:block/compressor/item')
        .mapColor('none')
        .hardness(1.5)
        .soundType('lantern')
        .renderType('cutout')
        .notSolid()
        .tagBlock('minecraft:mineable/pickaxe');
});
