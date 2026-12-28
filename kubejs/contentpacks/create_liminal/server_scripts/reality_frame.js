BlockEvents.rightClicked('kubejs:reality_controller', (event) => {
    let player = event.getPlayer();
    let controller = event.block;
    let level = event.getLevel();
    let pos_x = controller.getX();
    let pos_y = controller.getY();
    let pos_z = controller.getZ();
    let result;

    if (
        event.item.getId() == 'powergrid:punch_card' &&
        event.item.nbt != null
    ) {
        let cardId = event.item.nbt.getByteArray('Data')[0] % 16; // Just get the lower 4 bits
        if (cardId < 11 && cardId > 0) {
            global.start_reality_frame_event({
                item: {
                    getId: () => {
                        return `kubejs:data_chip${cardId}`;
                    },
                },
                getPlayer: () => {
                    return event.getPlayer();
                },
                getLevel: () => {
                    return event.getLevel();
                },
                block: event.block,
            });
        } else if (player != null) {
            player.tell(`Invalid address`);
        }
        event.cancel();
    }
});

ServerEvents.recipes((event) => {
    event
        .shaped(
            '16x kubejs:reality_frame',
            [
                //prettier-ignore
                'III',
                'MSM',
                'III',
            ],
            {
                I: '#forge:ingots/reality_alloy',
                M: 'tfmg:machine_input',
                S: 'tfmg:surface_scanner',
            },
        )
        .id('kubejs:create_liminal/reality_frame');
    event
        .shaped(
            'kubejs:reality_controller',
            [
                //prettier-ignore
                'ITI',
                'CMC',
                'IBI',
            ],
            {
                I: '#forge:ingots/reality_alloy',
                C: 'tfmg:circuit_board',
                T: 'powergrid:punch_card_reader',
                M: 'powergrid:crt',
                B: 'powergrid:contactor',
            },
        )
        .id('kubejs:create_liminal/reality_controller');
});
