BlockEvents.rightClicked('kubejs:reality_controller', (event) => {
    let player = event.getPlayer();
    let controller = event.block;
    let level = event.getLevel();
    let pos_x = controller.getX();
    let pos_y = controller.getY();
    let pos_z = controller.getZ();
    let result;

    if (event.item.getId() == 'powergrid:punch_card') {
        let cardData = event.item.customData;

        if (cardData != null) {
            let cardId = cardData.getByteArray('Data')[0] & 0x000f; // Just get the lower 4 bits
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
    }
});
