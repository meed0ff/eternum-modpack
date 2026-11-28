// kubejsstudio registry additions; re-apply merges by id
StartupEvents.registry('block', event => {
    event.create('kubejs:mithril_ore').displayName('Мифриловая руда').texture('kubejs:block/mid_tier_mithril').hardness(3).resistance(10).requiresTool(true).soundType('deepslate').renderType('cutout')
})
