package com.liminalindustries.create;

import net.minecraftforge.fml.common.Mod;
import net.minecraftforge.fml.event.lifecycle.FMLCommonSetupEvent;
import net.minecraftforge.fml.javafmlmod.FMLJavaModLoadingContext;

@Mod("create_liminal")
public class CreateLiminal {
    public CreateLiminal() {
        FMLJavaModLoadingContext.get().getModEventBus().addListener(this::setup);
    }
	private void setup(FMLCommonSetupEvent event) {
		event.enqueueWork(WallPiercerMovement::register);
	}
}
