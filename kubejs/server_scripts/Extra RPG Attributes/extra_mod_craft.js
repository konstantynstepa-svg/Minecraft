//Ну типа создание изделий, ещкере!
ServerEvents.recipes(event => {
  event.shaped('extraspellattributes:goldquartzring', [
    ' Q ',
    'G G',
    ' G '
  ], {
    G: 'minecraft:gold_ingot',
    Q: 'minecraft:quartz'
  });
//Кольцо
  event.shaped('extraspellattributes:goldquartzamulet', [
    ' S ',
    ' G ',
    ' Q '
  ], {
    G: 'minecraft:gold_ingot',
    Q: 'minecraft:quartz',
	S: 'minecraft:string'
  });
//Подвеска
  event.shaped('extraspellattributes:netheritediamondring', [
    ' D ',
    'G G',
    ' N '
  ], {
    G: 'minecraft:gold_ingot',
    N: 'minecraft:netherite_ingot',
	D: 'minecraft:diamond'
  });
//Кольцо
  event.shaped('extraspellattributes:netheritediamondamulet', [
    ' S ',
    'GNG',
    ' D '
  ], {
    S: 'minecraft:string',
    N: 'minecraft:netherite_ingot',
    D: 'minecraft:diamond',
    G: 'minecraft:gold_nugget'
  });
//Подвеска
});
