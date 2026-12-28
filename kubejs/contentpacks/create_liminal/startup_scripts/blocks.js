// Placeholder blocks to get the 1.21.1 port working, but these will go into createliminal

StartupEvents.registry('block', (event) => {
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
