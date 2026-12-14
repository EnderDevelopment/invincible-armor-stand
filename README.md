# Invincible Armor Stand

Invincible Armor Stand is a Minecraft Bedrock add-on that adds a custom armor stand entity with effectively infinite health. Every time the stand is hit, the damage dealt is shown on the action bar of nearby players, and the stand instantly heals back to full health, so it can never be killed by attacks. It is ideal as a damage testing dummy for comparing weapons, enchantments and attack builds in survival or creative worlds.

## Install

1. Download the add-on and you will get two pack folders:
   - `DamageDisplayArmorStand_BP` (behavior pack)
   - `DamageDisplayArmorStand_RP` (resource pack)
2. Import both packs into Minecraft Bedrock:
   - On Windows, double-click each `.mcpack` file if distributed that way, or copy the folders into `com.mojang/behavior_packs` and `com.mojang/resource_packs`.
   - On mobile, open the packs with Minecraft and they will import automatically.
3. Create or edit a world and activate both packs: add the behavior pack under "Behavior Packs" and the resource pack under "Resource Packs".
4. If your game version asks for it, enable cheats and the Beta APIs experiment so the damage display script can run.

## Use

1. Load the world with both packs active.
2. Summon the stand with the command `/summon enderdev:display_armor_stand`, or use its spawn egg (brown/tan colors) from the creative inventory.
3. Hit the stand with any weapon or attack. Within a moment, every player within 24 blocks of the stand sees an action bar message showing who dealt the damage and how much damage was dealt.
4. The stand instantly restores its own health to maximum after each hit, so it never dies from attacks. It is also immune to void, fall, drowning, fire, lava and starvation damage, and it never despawns.
5. The stand is nameable, so you can rename it with a name tag to distinguish multiple test dummies.

## Notes

- "Infinite" health is implemented as the maximum integer health value combined with an instant heal-to-full on every hit.
- The stand uses the vanilla armor stand model and textures, so it looks exactly like a normal armor stand.
- Posing and item-holding behavior may be limited compared to the vanilla armor stand.
- Requires Minecraft Bedrock 1.26.40 or newer.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/47272ae7-5873-4719-a8e9-799d3132fc6d?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=47272ae7-5873-4719-a8e9-799d3132fc6d
