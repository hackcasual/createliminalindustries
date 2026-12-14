## Notes to early players of this modpack

Prior to a decent polish pass, and tweak of the quest book, consider this a guide to help get through the tweaks this pack makes.

## Known issues

TFMG is a bit buggy, the centrifuge sculk processing can delete shards if the output is left in the machine, so make sure you have a way to automatically remove them if you happen to have multiple scrubbers

The blast furnace only accepts up to 64

## Chapter breakdown

### Chapter 1.

Ash alloy is now a 20% drop from pickaxing cement chunks, just like flint. To get early lava, it's now 7 clay balls with 2 blocks of flint.

### Chapter 2.

You'll want to build the coke oven from TFMG. The oven produces byproducts at a fixed time rate, but produces products faster based on size, you can use that to adjust how much CO2 and creosote you get. Prior to access to gold it might be tricky to make a smart pipe for filtering out the CO2. I'm planning on making the smokestack automatically remove CO2 without a pump if its directly adjacent a CO2 producer, but that's not currently implemented. For bootstrapping early treated wood, simply pump the output into the world, and bucket the creosote

### Chapter 2b.

You'll want to mine the blackstone in the library. Once you have that, zinc (from batteries), and steel you can make the diesel engine. It gives 1k SU from creosote.

### Chapter 3

Relevant crystalliser recipes are moved to the bulk fermenter. For the most part it works well with multiple recipes so you can have the same fermenter make redstone acid, then use the internal acid to make rose quartz.
For steel, you'll need to build the TFMG blast furnace, the ponder is pretty helpful, but a common confusion point is how to connect up the blast oven for the hot air. Fuel goes into the bottom, hot air out of the top, air in the side, CO2 out of the side (bottom block if more than 1 tall). Once the furnace is going you can switch the fuel from creosote to the furnace gas output of the furnace itself.
For making sculk shards, that's now done in the TFMG centrifuge, see the ponder for details. A simple 1x1 vat works. It's a bit buggy, so only run 1 at a time. Currently looking into this

### Chapter 4

Oil is processed in the TFMG refinery, and with access to brass, the huge diesel engine becomes available. Hovering over the buckets of fuel give the stats for them
To make phenolic resin, use a 9 block minimum chemical vat with a mixer attached, and a blaze burner.

At this point you'll need to make a minimal C:PG generator to power the atomic reconstructor, and later the empowerer, aluminum electorlyzer, arc furnace, etc...
Voltage doesn't matter for machines that take FE, but TFMG and PG machines do care. You'll need over 500 volts for copper/zinc electrodes, and 1,500 for the arc furnace graphite ones. The ponder on the various PG generator parts is a good start, and this generator calculator can help for serious planning https://www.desmos.com/calculator/vt8cu3icrc

While it is more complex than the alternator from C&A, it is noticeably more efficent in terms of FE per SU

The curious dust recipe now uses the magnetizer from C:PG, and snow balls can be made by fan freezing (using powdered snow)

Multi-servo press recipes are now available as basin press recipes. Just make sure you use the output spout of the basin, and not a direct chute/hopper/funnel

There should be enough modifications to allow you to build a reality frame
