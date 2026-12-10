function menu () {
    scene.setBackgroundColor(15)
    lista_de_texto = [
    "Gallina",
    "patatas",
    "cabra",
    "huevos",
    "caballo"
    ]
    game.showLongText(lista_de_texto, DialogLayout.Full)
}
let lista_de_texto: string[] = []
tiles.setCurrentTilemap(tilemap`Home`)
game.splash("Bienvenido al conversor de recusos")
menu()
