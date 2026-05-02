//Ну типа создание разного, ещкере!
ServerEvents.recipes(event => {
  event.shaped('2x spellbladenext:thread', [
    'RRR',
    'GEG',
    'FFF'
  ], {
    R: 'spellbladenext:runeblaze_ingot',
    G: 'spellbladenext:runegleam_ingot',
    F: 'spellbladenext:runefrost_ingot',
    E: 'loot_n_explore:ender_dragon_scales'
  });
//Нить
  event.shaped('spellbladenext:thesis_spell_book', [
    'RGF'
  ], {
    R: 'spellbladenext:runeblaze_ingot',
    G: 'spellbladenext:runegleam_ingot',
    F: 'spellbladenext:runefrost_ingot'
  });
//Заключение
});
