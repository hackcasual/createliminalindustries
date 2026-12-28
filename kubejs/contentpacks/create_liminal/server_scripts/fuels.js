ServerEvents.recipes((event) => {
    let swap = (oldId, json) => {
        event.remove({ id: oldId });
        event
            .custom(json)
            .id('kubejs:create_liminal/' + oldId.replace(':', '/'));
    };

    // Make LPG a good late game normal heat fuel for blaze burning
    event
        .custom({
            type: 'createaddition:liquid_burning',
            input: { fluidTag: 'forge:lpg', amount: 1000 },
            burnTime: 48000,
        })
        .id('kubejs:create_liminal/liquid_burning/lpg');

    // Biodiesel is available much earlier, disable its superheating effect
    swap('createaddition:liquid_burning/biodiesel', {
        type: 'createaddition:liquid_burning',
        input: { fluidTag: 'forge:biodiesel', amount: 1000 },
        burnTime: 24000,
    });
});
