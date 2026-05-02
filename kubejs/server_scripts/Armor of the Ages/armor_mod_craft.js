//Ну типа создание броньки, ещкере!
ServerEvents.recipes(event => {
  event.remove({output: 'armoroftheages:centurion_armor_head'});
  event.shaped('armoroftheages:centurion_armor_head', [
    'RRR',
    'BGB',
    'FLF',
  ], {
    F: 'minecraft:feather',
    G: 'minecraft:gold_ingot',
    L: 'minecraft:leather_helmet',
    R: 'minecraft:red_dye',
    B: 'minecraft:gold_block'
  });
//Шлем
  event.remove({output: 'armoroftheages:centurion_armor_chest'});
  event.shaped('armoroftheages:centurion_armor_chest', [
    'RBR',
    'BBB',
    'GCG'
  ], {
    G: 'minecraft:gold_ingot',
    C: 'minecraft:leather_chestplate',
    R: 'minecraft:red_dye',
    B: 'minecraft:gold_block'
  });
//Нагрудник
  event.remove({output: 'armoroftheages:centurion_armor_legs'});
  event.shaped('armoroftheages:centurion_armor_legs', [
    'RGR',
    'BLB',
    'B B'
  ], {
    G: 'minecraft:gold_ingot',
	L: 'minecraft:leather_leggings',
    R: 'minecraft:red_dye',
    B: 'minecraft:gold_block'
  });
//Поножи
  event.remove({output: 'armoroftheages:centurion_armor_feet'});
  event.shaped('armoroftheages:centurion_armor_feet', [
    'LTL',
    'RBR',
    ' G '
  ], {
    G: 'minecraft:gold_ingot',
	T: 'minecraft:leather_boots',
	L: 'minecraft:leather',
    R: 'minecraft:red_dye',
    B: 'minecraft:gold_block'
  });
//Ботинки
  event.remove({output: 'armoroftheages:japanese_light_armor_chest'});
  event.shaped('armoroftheages:japanese_light_armor_chest', [
    'RIR',
    'SCS',
    'LLL'
  ], {
    I: 'minecraft:iron_chestplate',
	S: 'minecraft:string',
	C: 'minecraft:leather_chestplate',
    L: 'minecraft:leather',
	R: 'minecraft:iron_ingot'
  });
//Нагрудник
  event.remove({output: 'armoroftheages:japanese_light_armor_legs'});
  event.shaped('armoroftheages:japanese_light_armor_legs', [
    'SIS',
    'LCL',
    ' R '
  ], {
    I: 'minecraft:iron_leggings',
	S: 'minecraft:string',
	C: 'minecraft:leather_leggings',
    L: 'minecraft:leather',
	R: 'minecraft:iron_ingot'
  });
//Поножи
});

