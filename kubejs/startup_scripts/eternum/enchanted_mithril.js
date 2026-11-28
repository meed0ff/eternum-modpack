// ETERNUM custom material addition. The existing user items.js is untouched.
StartupEvents.registry('item', event => {
  event.create('enchanted_mithril')
    .displayName('Зачарованный Мифрил')
    .texture('kubejs:item/mithril')
    .rarity('epic')
    .glow(true)
    .fireResistant(true);
});
