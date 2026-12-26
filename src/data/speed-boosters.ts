// Speed boosters (focal reducers) for the crop factor converter at /tools/crop-factor.
//
// A speed booster sits between a lens and a camera. Its multiplier is the reduction ratio: the lens
// reaches the sensor at multiplier × focal length, and it gains about -2 × log2(multiplier) stops of
// light. So 0.71× adds about one stop and 0.64× about 1⅓ stops.
//
// Built from retailer listings and maker pages found by search. It is not a full catalogue of every
// adapter made, and some multipliers come from a listing rather than the maker's spec sheet. Check the
// maker's site for current models, mounts and stock before you rely on an entry.

export interface SpeedBooster {
  id: string;
  brand: string;
  model: string; // as the maker names it, with the ratio
  mounts: string; // lens mount → camera mount
  multiplier: number; // reduction ratio, e.g. 0.71
  note?: string;
}

export const SPEED_BOOSTERS: SpeedBooster[] = [
  // Metabones
  { id: "metabones-ultra-ii-ef-e", brand: "Metabones", model: "Speed Booster ULTRA II 0.71×", mounts: "Canon EF → Sony E", multiplier: 0.71 },
  { id: "metabones-ultra-ef-mft", brand: "Metabones", model: "Speed Booster ULTRA 0.71×", mounts: "Canon EF → Micro Four Thirds", multiplier: 0.71, note: "Original version. The II is the update for OM System bodies." },
  { id: "metabones-ultra-ii-ef-mft", brand: "Metabones", model: "Speed Booster ULTRA II 0.71×", mounts: "Canon EF → Micro Four Thirds", multiplier: 0.71, note: "Works with OM System bodies." },
  { id: "metabones-xl-ef-mft", brand: "Metabones", model: "Speed Booster XL 0.64×", mounts: "Canon EF → Micro Four Thirds", multiplier: 0.64, note: "Original version." },
  { id: "metabones-xl-ii-ef-mft", brand: "Metabones", model: "Speed Booster XL II 0.64×", mounts: "Canon EF → Micro Four Thirds", multiplier: 0.64, note: "Works with OM System bodies." },
  { id: "metabones-cine-ultra-ef-rf", brand: "Metabones", model: "CINE Speed Booster ULTRA 0.71×", mounts: "Canon EF → Canon RF", multiplier: 0.71, note: "CINE versions get no firmware updates." },
  { id: "metabones-ultra-nikonfg-mft", brand: "Metabones", model: "Speed Booster ULTRA 0.71×", mounts: "Nikon F/G → Micro Four Thirds", multiplier: 0.71 },
  { id: "metabones-xl-nikonfg-mft", brand: "Metabones", model: "Speed Booster XL 0.64×", mounts: "Nikon F/G → Micro Four Thirds", multiplier: 0.64 },
  { id: "metabones-ultra-nikong-e", brand: "Metabones", model: "Speed Booster ULTRA 0.71×", mounts: "Nikon G → Sony E", multiplier: 0.71 },
  { id: "metabones-ultra-nikong-z", brand: "Metabones", model: "Speed Booster ULTRA 0.71×", mounts: "Nikon G → Nikon Z", multiplier: 0.71, note: "No electronic contacts, so manual focus and no aperture control." },
  { id: "metabones-ultra-sonya-e", brand: "Metabones", model: "Speed Booster ULTRA 0.71×", mounts: "Sony A → Sony E", multiplier: 0.71 },
  { id: "metabones-ultra-sonya-x", brand: "Metabones", model: "Speed Booster ULTRA 0.71×", mounts: "Sony A → Fujifilm X", multiplier: 0.71 },
  { id: "metabones-cine-pl-e", brand: "Metabones", model: "CINE Speed Booster ULTRA 0.71×", mounts: "PL → Sony E", multiplier: 0.71, note: "CINE versions get no firmware updates." },
  { id: "metabones-cine-pl-l", brand: "Metabones", model: "CINE Speed Booster ULTRA 0.71×", mounts: "PL → Leica L", multiplier: 0.71, note: "CINE versions get no firmware updates." },
  { id: "metabones-ultra-om-mft", brand: "Metabones", model: "Speed Booster ULTRA 0.71×", mounts: "Olympus OM → Micro Four Thirds", multiplier: 0.71, note: "Also made for Minolta MD, Leica R, Canon FD and Contax/Yashica lenses." },
  { id: "metabones-cine-ultra-ef-bmpcc4k", brand: "Metabones", model: "CINE Speed Booster ULTRA 0.71×", mounts: "Canon EF → Blackmagic Pocket Cinema Camera 4K", multiplier: 0.71, note: "Blackmagic versions get no updates." },
  { id: "metabones-cine-xl-ef-bmpcc4k", brand: "Metabones", model: "CINE Speed Booster XL 0.64×", mounts: "Canon EF → Blackmagic Pocket Cinema Camera 4K", multiplier: 0.64, note: "Blackmagic versions get no updates." },

  // Viltrox
  { id: "viltrox-ef-e2", brand: "Viltrox", model: "EF-E II 0.71×", mounts: "Canon EF → Sony E", multiplier: 0.71 },
  { id: "viltrox-ef-z2", brand: "Viltrox", model: "EF-Z2 0.71×", mounts: "Canon EF → Nikon Z", multiplier: 0.71, note: "Keeps autofocus and stabilisation." },
  { id: "viltrox-ef-fx2", brand: "Viltrox", model: "EF-FX2 AF 0.71×", mounts: "Canon EF → Fujifilm X", multiplier: 0.71, note: "Out of stock at one retailer when checked." },
  { id: "viltrox-ef-m2", brand: "Viltrox", model: "EF-M2 0.71×", mounts: "Canon EF → Micro Four Thirds", multiplier: 0.71, note: "Also sold as the EF-M2 Pro and EF-M2 II." },

  // Kipon
  { id: "kipon-baveyes-ef-e", brand: "Kipon", model: "Baveyes 0.7× AF Mark II", mounts: "Canon EF → Sony E", multiplier: 0.7, note: "Autofocus version." },
  { id: "kipon-baveyes-ef-x", brand: "Kipon", model: "Baveyes EF/X 0.7× AF", mounts: "Canon EF → Fujifilm X", multiplier: 0.7, note: "Autofocus version." },
  { id: "kipon-baveyes-ef-mft", brand: "Kipon", model: "Baveyes 0.7× AF", mounts: "Canon EF → Micro Four Thirds", multiplier: 0.7, note: "Autofocus version." },
  { id: "kipon-baveyes-nikonf-e", brand: "Kipon", model: "Baveyes 0.7×", mounts: "Nikon F → Sony E", multiplier: 0.7, note: "Manual focus." },
  { id: "kipon-baveyes-nikonf-x", brand: "Kipon", model: "Baveyes 0.7×", mounts: "Nikon F → Fujifilm X", multiplier: 0.7, note: "Manual focus." },
  { id: "kipon-baveyes-m645-gfx", brand: "Kipon", model: "Baveyes 0.8×", mounts: "Mamiya 645 → Fujifilm GFX", multiplier: 0.8 },

  // Zhongyi (Mitakon)
  { id: "zhongyi-lens-turbo-ii-nikon-z", brand: "Zhongyi (Mitakon)", model: "Lens Turbo II 0.72×", mounts: "Nikon F, Canon EF or M42 → Nikon Z", multiplier: 0.72, note: "Made for Nikon Z APS-C bodies." },
  { id: "zhongyi-lens-turbo-ii-sony-e", brand: "Zhongyi (Mitakon)", model: "Lens Turbo II 0.726×", mounts: "Nikon AI, Canon EF, Canon FD, Minolta MD, Pentax K or M42 → Sony E", multiplier: 0.726, note: "On full frame Sony bodies, set Crop Mode." },
  { id: "zhongyi-lens-turbo-ii-fuji-x", brand: "Zhongyi (Mitakon)", model: "Lens Turbo II 0.73×", mounts: "Canon EF → Fujifilm X", multiplier: 0.73 },
  { id: "zhongyi-lens-turbo-ii-mft", brand: "Zhongyi (Mitakon)", model: "Lens Turbo II 0.726×", mounts: "Canon EF → Micro Four Thirds", multiplier: 0.726 },

  // Commlite
  { id: "commlite-ef-fuji-x", brand: "Commlite", model: "Speed booster 0.71× AF", mounts: "Canon EF → Fujifilm X", multiplier: 0.71, note: "Autofocus and electronic aperture." },
  { id: "commlite-ef-eos-m", brand: "Commlite", model: "Speed booster 0.71× AF", mounts: "Canon EF → Canon EOS M", multiplier: 0.71, note: "Electronic iris and autofocus." },
  { id: "commlite-aef-mft", brand: "Commlite", model: "AEF-MFT 0.71×", mounts: "Canon EF → Micro Four Thirds", multiplier: 0.71 },
];
