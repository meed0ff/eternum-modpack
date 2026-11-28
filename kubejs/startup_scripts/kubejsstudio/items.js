// kubejsstudio registry additions; re-apply merges by id
StartupEvents.registry('item', event => {
    event.create('kubejs:crystal').displayName('Кристалл Магии').texture('mekanism:item/crystal').maxStackSize(100).rarity('epic').fireResistant(true)
    event.create('kubejs:enchanted_psidust').displayName('Зачарованная Пси пыль').texture('psi:item/psidust').rarity('rare').glow(true).fireResistant(true)
    event.create('kubejs:enchanted_diamond').displayName('Зачарованный Алмаз').texture('mekanism:item/enriched_diamond').rarity('rare').glow(true)
    event.create('kubejs:enchanted_iron').displayName('Зачарованное Железо').texture('mekanism:item/enriched_iron').maxStackSize(128).rarity('rare').glow(true)
    event.create('kubejs:enchanted_gold').displayName('Зачарованное Золото').texture('mekanism:item/enriched_gold').rarity('rare').glow(true)
    event.create('kubejs:enchanted_netherite').displayName('Зачарованный Незерит').texture('minecraft:item/netherite_scrap').rarity('epic').glow(true)
    event.create('kubejs:enchanted_psimetal').displayName('Зачарованный Пси металл').texture('psi:item/psimetal').rarity('rare').glow(true)
    event.create('kubejs:sword_of_livida', 'sword').displayName('Меч Ливиды').texture('kubejs:item/livid_dagger').maxStackSize(1).rarity('epic').glow(true).tier('diamond').attackDamageBaseline(10).speedBaseline(5)
    event.create('kubejs:mithril_crystal').displayName('Мифрил').texture('kubejs:item/mithril').rarity('uncommon').fireResistant(true)
})
