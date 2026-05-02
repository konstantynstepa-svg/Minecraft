//Ну типа создание безделушек, ещкере!
ServerEvents.recipes(event => {
  event.remove({output: 'things:monocle'});
  event.shaped('things:monocle', [
    'AGR',
    'GCG',
    'IGT'
  ], {
    I: 'minecraft:iron_nugget',
    G: 'minecraft:gold_ingot',
    C: 'minecraft:clock',
    R: 'minecraft:redstone',
    A: 'minecraft:amethyst_shard',
    T: 'things:gleaming_powder'
  });
//Маска
  event.remove({output: 'things:shock_absorber'});
  event.shaped('things:shock_absorber', [
    'WTW',
    'PGP',
    'WWW'
  ], {
    W: 'minecraft:white_wool',
    P: 'minecraft:phantom_membrane',
    G: 'things:gleaming_compound',
    T: 'things:gleaming_powder'
  });
//Обувь
});
