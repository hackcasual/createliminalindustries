package com.liminalindustries.create.mixin;

import net.minecraft.core.BlockPos;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.world.level.Level;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfoReturnable;

// Patches the custom lighning handler for CEI, allows lightning when there's blocks above
@Mixin(targets = "plus.dragons.createenchantmentindustry.util.BlazeLightningHelper", remap = false)
public abstract class NetherLightningFix {
    @Inject(method = "getStrikePos", at = @At("HEAD"), cancellable = true)
    private static void liminal$ignoreCeiling(Level level, BlockPos pos, CallbackInfoReturnable<BlockPos> cir) {
        //
        if (level.dimension() == Level.NETHER)
            cir.setReturnValue(pos);
        else
            cir.setReturnValue(null);
    }

    // Patches the second condition for the rod position filter, since we're
    // technically below bedrock
    @Inject(method = "lambda$strikeLightning$1", at = @At("HEAD"), cancellable = true)
    private static void liminal$ignoreBlocksAbove(ServerLevel level, BlockPos rod,
            CallbackInfoReturnable<Boolean> cir) {
        cir.setReturnValue(Boolean.TRUE);
    }
}
