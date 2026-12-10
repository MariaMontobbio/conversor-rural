namespace SpriteKind {
    export const item = SpriteKind.create()
}
function menu () {
    scene.setBackgroundColor(15)
    items = [
    miniMenu.createMenuItem("Gallina", img`
        . . . . . . . . . . b 5 b . . . 
        . . . . . . . . . b 5 b . . . . 
        . . . . . . b b b b b b . . . . 
        . . . . . b b 5 5 5 5 5 b . . . 
        . . . . b b 5 d 1 f 5 5 d f . . 
        . . . . b 5 5 1 f f 5 d 4 c . . 
        . . . . b 5 5 d f b d d 4 4 . . 
        . b b b d 5 5 5 5 5 4 4 4 4 4 b 
        b d d d b b d 5 5 4 4 4 4 4 b . 
        b b d 5 5 5 b 5 5 5 5 5 5 b . . 
        c d c 5 5 5 5 d 5 5 5 5 5 5 b . 
        c b d c d 5 5 b 5 5 5 5 5 5 b . 
        . c d d c c b d 5 5 5 5 5 d b . 
        . . c b d d d d d 5 5 5 b b . . 
        . . . c c c c c c c c b b . . . 
        . . . . . . . . . . . . . . . . 
        `),
    miniMenu.createMenuItem("Patatas", img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `),
    miniMenu.createMenuItem("Cabra", img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `),
    miniMenu.createMenuItem("Huevos", img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . b b b b . . . . . . 
        . . . . b b 1 1 1 1 b b . . . . 
        . . . . b 1 1 1 3 3 1 b . . . . 
        . . . b 1 1 1 1 3 3 3 1 b . . . 
        . . . b 1 1 3 1 1 3 3 1 b . . . 
        . . b d 1 1 1 1 1 1 1 1 d b . . 
        . . b d 3 3 1 1 1 1 1 1 d b . . 
        . . b b 3 3 1 1 1 1 3 3 d b . . 
        . . c b b d 1 1 1 3 3 b d c . . 
        . . c d d d d d d b b b d c . . 
        . . c b d d b b d b b d b c . . 
        . . . c d d b b d d d d c . . . 
        . . . . c b d d d d b c . . . . 
        . . . . . c c c c c c . . . . . 
        `),
    miniMenu.createMenuItem("Caballo", img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `)
    ]
    myMenu = miniMenu.createMenuFromArray(items)
    miniMenu.setTitle(myMenu, "Items")
    miniMenu.setFrame(myMenu, img`
        ...cc..............................cc.....
        ..c55c..bbbb...bbbbb...bbbbb......c55c....
        .cb55bcbdddbbbbbdddbbbbbdddbbbbbbcb55bc...
        b555555bbdddb111bdddb111bdddb11db555555b..
        bb5555bbbbdb11111bdb11111bdb1111bb5555bb..
        cb5555bcddd11111ddd11111ddd11111cb5555bc..
        .c5bb5c1111d111d111d111d111d111ddc5bb5c...
        .cbbbbc11111111111111111111111111cbbbbc...
        ..b1111111111111111111111111111111dddbb...
        ..b11111111111111111111111111111111dbbdb..
        ..bb1111111111111111111111111111111dbddb..
        .bbdb1d1111111111111111111111111111ddddb..
        .bdddd1111111111111111111111111111d1bdbb..
        .bddbd1111111111111111111111111111111bb...
        .bdb1d11111111111111111111111111111111b...
        .bb111d1111111111111111111111111111111b...
        ..b1111111111111111111111111111111d111bb..
        ..b11111111111111111111111111111111d1bdb..
        ..bb1111111111111111111111111111111dbddb..
        .bbdb1d1111111111111111111111111111ddddb..
        .bdddd1111111111111111111111111111d1bdbb..
        .bddbd1111111111111111111111111111111bb...
        .bdb1d11111111111111111111111111111111b...
        .bb111d1111111111111111111111111111111b...
        ..b1111111111111111111111111111111d111bb..
        ..b11111111111111111111111111111111d1bdb..
        ..bb1111111111111111111111111111111dbddb..
        .bbdb1d1111111111111111111111111111ddddb..
        .bdddd1111111111111111111111111111d1bdbb..
        .bddbd1111111111111111111111111111111bb...
        .bdbb111111111111111111111111111111111b...
        .bbbd111111111111111111111111111111111b...
        ..bcc11111111111111111111111111111dccdb...
        ..c55c1111111d111d111d111d111d1111c55cb...
        .cb55bcdd11111ddd11111ddd11111dddcb55bc...
        b555555bd1111bdb11111bdb11111bdbb555555b..
        bb5555bbdd11bdddb111bdddb111bdddbb5555bb..
        cb5555bcbbbbbbdddbbbbbdddbbbbbddcb5555bc..
        .c5bb5c......bbbbb...bbbbb...bbbbc5bb5c...
        .cbbbbc..........................cbbbbc...
        ..........................................
        ..........................................
        `)
    items.setPosition(80, 60)
}
let myMenu: Sprite = null
let items: miniMenu.MenuItem[] = []
tiles.setCurrentTilemap(tilemap`Home`)
game.showLongText("Bienvenido al conversor de recursos", DialogLayout.Center)
menu()
