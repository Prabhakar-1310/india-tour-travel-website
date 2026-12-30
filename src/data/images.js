// Local high-resolution landmark photography manifest (Wikimedia Commons)
// Uses Vite BASE_URL so images resolve cleanly on both localhost and GitHub Pages subpaths.
const BASE = import.meta.env.BASE_URL || './';
const img = (name) => `${BASE}images/${name}.jpg`;

export const DESTINATION_IMAGES = {
  varanasi: img('varanasi'),
  ayodhya: img('ayodhya'),
  agra: img('agra'),
  mathura: img('mathura'),
  delhi: img('delhi'),
  kerala: img('kerala'),
  munnar: img('munnar'),
  coorg: img('coorg'),
  mysuru: img('mysuru'),
  hampi: img('hampi'),
  chikmagalur: img('chikmagalur'),
  wayanad: img('wayanad'),
  gokarna: img('gokarna'),
  jaipur: img('jaipur'),
  rishikesh: img('rishikesh'),
  goa: img('goa'),
  ladakh: img('ladakh'),
  manali: img('manali'),
  madurai: img('madurai'),
  darjeeling: img('darjeeling'),
  puri: img('puri'),
};

export const getDestinationImage = (key) =>
  DESTINATION_IMAGES[key] || img(key);
