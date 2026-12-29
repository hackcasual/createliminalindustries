// Just disable casting from TFMG, Tinkers is currently how its done, but this will change

ServerEvents.recipes((event) => {
    event.remove({ type: 'tfmg:casting' });
});
