import { world, system } from "@minecraft/server";

const STAND_ID = "enderdev:display_armor_stand";

function showDamage(stand, damage, sourceName) {
  for (const player of dimension.getPlayers()) {
    // Show the damage to every player within 24 blocks of the stand
    if (player.location && stand.location) {
      const dx = player.location.x - stand.location.x;
      const dy = player.location.y - stand.location.y;
      const dz = player.location.z - stand.location.z;
      if (dx * dx + dy * dy + dz * dz <= 24 * 24) {
        player.onScreenDisplay.setActionBar(
          `§e${sourceName}§r dealt §c${damage}§r damage to the armor stand (total hits heal it back instantly)`
        );
      }
    }
  }
}

world.afterEvents.entityHurt.subscribe((event) => {
  const stand = event.hurtEntity;
  if (!stand || stand.typeId !== STAND_ID) return;

  const damage = Math.round(event.damage * 10) / 10;
  const attacker = event.damageSource?.damagingEntity;
  const sourceName = attacker && attacker.typeId === "minecraft:player"
    ? attacker.name
    : (attacker ? attacker.typeId.replace("minecraft:", "") : "unknown");

  system.run(() => {
    try {
      // Infinite health: instantly restore the stand to full health
      const health = stand.getComponent("minecraft:health");
      if (health) {
        health.resetToMaxValue();
      }
    } catch (e) {
      // The stand may already be gone; nothing to do
    }

    showDamage(stand, damage, sourceName);
  });
});
