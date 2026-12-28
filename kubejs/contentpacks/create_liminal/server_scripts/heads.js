// Add some ways to collect heads

LootJS.modifiers((event) => {
    event
        .addEntityLootModifier('minecraft:stray')
        .matchDamageSource((source) => {
            source.anyType('create.mechanical_saw', 'electrocution');
        })
        .randomChance(0.05)
        .addLoot('tconstruct:stray_head');
});

LootJS.modifiers((event) => {
    event
        .addEntityLootModifier('minecraft:blaze')
        .matchDamageSource((source) => {
            source.anyType('create.mechanical_saw', 'electrocution');
        })
        .randomChance(0.5)
        .addLoot('tconstruct:blaze_head');
});
