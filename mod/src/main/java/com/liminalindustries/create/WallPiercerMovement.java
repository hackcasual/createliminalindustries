package com.liminalindustries.create;

import org.joml.Vector3f;

import com.simibubi.create.api.behaviour.movement.MovementBehaviour;
import com.simibubi.create.content.contraptions.behaviour.MovementContext;

import net.minecraft.tags.TagKey;
import net.minecraft.world.level.Level;
import net.minecraft.world.level.block.Block;
import net.minecraft.world.level.block.Blocks;
import net.minecraft.world.level.block.state.BlockState;
import net.minecraft.world.level.block.state.properties.BlockStateProperties;
import net.minecraft.world.level.block.state.properties.DirectionProperty;
import net.minecraft.world.level.block.state.properties.Half;
import net.minecraft.world.level.levelgen.structure.templatesystem.StructureTemplate;
import net.minecraft.world.phys.Vec3;
import net.minecraft.core.BlockPos;
import net.minecraft.core.Direction;
import net.minecraft.core.particles.DustColorTransitionOptions;
import net.minecraft.core.registries.Registries;
import net.minecraft.resources.ResourceLocation;
import net.minecraft.server.level.ServerLevel;
import net.minecraftforge.registries.ForgeRegistries;
// Copy of the behavior from the KubeJS implementation in "wall_destroyer.js"

public class WallPiercerMovement implements MovementBehaviour {
    public static final ResourceLocation PIERCER = ResourceLocation.fromNamespaceAndPath("kubejs", "wall_destroyer");
    private static final TagKey<Block> POOL_LOCKERS = TagKey.create(Registries.BLOCK,
            ResourceLocation.fromNamespaceAndPath("kubejs", "pool_lockers"));
    private static final TagKey<Block> WAYSTONES = TagKey.create(Registries.BLOCK,
            ResourceLocation.fromNamespaceAndPath("waystones", "waystone"));

    private static final DustColorTransitionOptions DUST = new DustColorTransitionOptions(new Vector3f(0, 0.5f, 1),
            new Vector3f(0, 1, 1), 5);

    private static final DirectionProperty FACING = BlockStateProperties.FACING;

    public static void register() {
        Block block = ForgeRegistries.BLOCKS.getValue(PIERCER);
        if (block == null || block == Blocks.AIR)
            return;
        MovementBehaviour.REGISTRY.register(block, new WallPiercerMovement());
    }

    private static boolean isPiercerFacing(BlockState state, Direction facing) {
        if (state == null)
            return false;

        return PIERCER.equals(ForgeRegistries.BLOCKS.getKey(state.getBlock())) &&
                state.hasProperty(FACING) &&
                state.getValue(FACING) == facing;
    }

    private static Direction toWorld(MovementContext ctx, Direction local) {
        Vec3 v = ctx.rotation.apply(Vec3.atLowerCornerOf(local.getNormal()));
        return Direction.getNearest(v.x, v.y, v.z);
    }

    @Override
    public void visitNewPosition(MovementContext ctx, BlockPos pos) {
        Level level = ctx.world;
        if (level == null || level.isClientSide || !ctx.state.hasProperty(FACING))
            return;

        Direction localFacing = ctx.state.getValue(FACING);
        Direction localBack = localFacing.getOpposite();
        Direction back = toWorld(ctx, localBack);
        BlockPos wall = pos.relative(back);

        StructureTemplate.StructureBlockInfo onContraption = ctx.contraption == null ? null
                : ctx.contraption.getBlocks().get(ctx.localPos.relative(localBack, 2));

        if (onContraption != null) { // On the contraption
            if (!isPiercerFacing(onContraption.state(), localBack))
                return;
        } else { // In the world
            if (!isPiercerFacing(level.getBlockState(wall.relative(back)), back))
                return;
        }

        BlockState target = level.getBlockState(wall);

        if (target.isAir() || target.is(WAYSTONES) || ForgeRegistries.BLOCKS.getKey(target.getBlock()).equals(PIERCER))
            return;

        if (target.is(POOL_LOCKERS)) {

            switch (target.getValue(BlockStateProperties.HALF)) {
                case TOP: {
                    BlockState bottomBlock = level.getBlockState(wall.below());
                    if (bottomBlock.is(POOL_LOCKERS)
                            && bottomBlock.getValue(BlockStateProperties.HALF).equals(Half.BOTTOM)) {
                        level.setBlock(wall, Blocks.AIR.defaultBlockState(), 3);
                        level.setBlock(wall.below(), Blocks.AIR.defaultBlockState(), 3);
                    } else {
                        return;
                    }
                }

                    break;
                case BOTTOM: {
                    BlockState topBlock = level.getBlockState(wall.above());
                    if (topBlock.is(POOL_LOCKERS) && topBlock.getValue(BlockStateProperties.HALF).equals(Half.TOP)) {
                        level.setBlock(wall, Blocks.AIR.defaultBlockState(), 3);
                        level.setBlock(wall.above(), Blocks.AIR.defaultBlockState(), 3);
                    } else {
                        return;
                    }
                }

                    break;
                default:
                    return;
            }
        } else {
            level.setBlock(wall, Blocks.AIR.defaultBlockState(), 3);
        }

        // TODO: Add sounds

        if (level instanceof ServerLevel sl)
            sl.sendParticles(DUST, wall.getX() + 0.5, wall.getY() + 0.5, wall.getZ() + 0.5, 50, 0.5, 0.5, 0.5, 0);
    }
}
