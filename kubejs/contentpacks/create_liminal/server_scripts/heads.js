// Add some ways to collect heads

LootJS.modifiers((event) => {
    event
        .addEntityModifier('minecraft:stray')
        .matchDamageSource({
            tags: [{ id: 'kubejs:drops_head', expected: true }],
        })
        .randomChance(0.05)
        .addLoot('tconstruct:stray_head');
});

LootJS.modifiers((event) => {
    event
        .addEntityModifier('minecraft:blaze')
        .matchDamageSource({
            tags: [{ id: 'kubejs:drops_head', expected: true }],
        })
        .randomChance(0.5)
        .addLoot('tconstruct:blaze_head');
});
