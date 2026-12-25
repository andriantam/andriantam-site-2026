// Sensor formats, crop factors and camera bodies for the crop factor converter at /tools/crop-factor.
//
// Crop factor = diagonal of a full-frame sensor / diagonal of the sensor in question.
// Full frame is 36 x 24 mm, so its diagonal is 43.27 mm. Every crop factor here is computed from
// the sensor's width and height, never typed in.
//
// Format dimensions come from Wikipedia's "Image sensor format" and "Crop factor" articles, with
// the 4x5 and 6x4.5 film frames taken at their standard sizes. The Sony E-mount bodies were checked
// against Wikipedia's "List of Sony E-mount cameras". Every other body-to-format mapping (the RX and
// ZV-1 compacts, and all other brands) is from memory of each maker's line and has not been checked
// against a spec page, so verify a body against its manufacturer page before you rely on it.

export interface SensorFormat {
  id: string;
  name: string; // shown in the picker
  w: number; // mm, long side
  h: number; // mm, short side
  nominal?: number; // the crop factor the maker or industry quotes, when there is one
}

export interface Body {
  brand: string;
  model: string;
  format: string; // SensorFormat id
}

export const REFERENCE_DIAGONAL = Math.hypot(36, 24); // 43.27 mm, the 35mm full frame

export const cropFactor = (f: Pick<SensorFormat, "w" | "h">) => REFERENCE_DIAGONAL / Math.hypot(f.w, f.h);

// Ordered from largest sensor to smallest.
export const FORMATS: SensorFormat[] = [
  { id: "lf_4x5", name: "4×5 in large format (film)", w: 101.6, h: 127 },
  { id: "mf_6x7", name: "6×7 cm medium format (film)", w: 70, h: 56 },
  { id: "mf_6x6", name: "6×6 cm medium format (Hasselblad H)", w: 56, h: 56 },
  { id: "mf_645", name: "6×4.5 cm medium format (645 film)", w: 56, h: 41.5 },
  { id: "mf_54x40", name: "54×40 mm medium format (Phase One IQ, Hasselblad H6D)", w: 53.9, h: 40.4 },
  { id: "mf_leica_s", name: "45×30 mm (Leica S)", w: 45, h: 30 },
  { id: "mf_44x33", name: "44×33 mm medium format (Fujifilm GFX, Hasselblad X, Pentax 645Z)", w: 43.8, h: 32.9, nominal: 0.79 },
  { id: "ff", name: "Full frame 35mm (36×24)", w: 36, h: 24, nominal: 1 },
  { id: "aps_h", name: "APS-H (Canon)", w: 27.9, h: 18.6, nominal: 1.3 },
  { id: "aps_c_canon", name: "APS-C (Canon EF-S, RF-S, EF-M)", w: 22.3, h: 14.9, nominal: 1.6 },
  { id: "aps_c", name: "APS-C (Sony, Nikon DX, Fujifilm X, Pentax K)", w: 23.5, h: 15.6, nominal: 1.5 },
  { id: "aps_c_foveon", name: "APS-C Foveon (Sigma DP)", w: 20.7, h: 13.8, nominal: 1.7 },
  { id: "g1x_1_5in", name: "1.5-inch (Canon G1 X Mark II)", w: 18.7, h: 14 },
  { id: "mft", name: "Micro Four Thirds (Panasonic, OM System, Blackmagic)", w: 17.3, h: 13, nominal: 2 },
  { id: "one_inch", name: "1-inch (Sony RX, Nikon CX, Canon PowerShot G)", w: 13.2, h: 8.8, nominal: 2.7 },
  { id: "one_1_7", name: "1/1.7-inch (Pentax Q7 and similar)", w: 7.6, h: 5.7, nominal: 4.55 },
  { id: "one_2_3", name: "1/2.3-inch (compacts, action cameras)", w: 6.17, h: 4.55, nominal: 5.6 },
];

export const formatById = (id: string) => FORMATS.find((f) => f.id === id)!;

export const BODIES: Body[] = [
  // Canon
  { brand: "Canon", model: "EOS R1", format: "ff" },
  { brand: "Canon", model: "EOS R3", format: "ff" },
  { brand: "Canon", model: "EOS R5 Mark II", format: "ff" },
  { brand: "Canon", model: "EOS R5", format: "ff" },
  { brand: "Canon", model: "EOS R6 Mark II", format: "ff" },
  { brand: "Canon", model: "EOS R8", format: "ff" },
  { brand: "Canon", model: "EOS RP", format: "ff" },
  { brand: "Canon", model: "EOS 5D Mark IV", format: "ff" },
  { brand: "Canon", model: "EOS-1D X Mark III", format: "ff" },
  { brand: "Canon", model: "EOS R7", format: "aps_c_canon" },
  { brand: "Canon", model: "EOS R10", format: "aps_c_canon" },
  { brand: "Canon", model: "EOS R50", format: "aps_c_canon" },
  { brand: "Canon", model: "EOS R100", format: "aps_c_canon" },
  { brand: "Canon", model: "EOS 90D", format: "aps_c_canon" },
  { brand: "Canon", model: "EOS 850D (Rebel T8i)", format: "aps_c_canon" },
  { brand: "Canon", model: "EOS 7D Mark II", format: "aps_c_canon" },
  { brand: "Canon", model: "EOS M6 Mark II", format: "aps_c_canon" },
  { brand: "Canon", model: "EOS M50 Mark II", format: "aps_c_canon" },
  { brand: "Canon", model: "EOS-1D Mark IV", format: "aps_h" },
  { brand: "Canon", model: "PowerShot G1 X Mark II", format: "g1x_1_5in" },
  { brand: "Canon", model: "PowerShot G7 X Mark III", format: "one_inch" },
  { brand: "Canon", model: "PowerShot G9 X Mark II", format: "one_inch" },

  // Sony (E-mount cross-checked against Wikipedia's list)
  { brand: "Sony", model: "α1 II", format: "ff" },
  { brand: "Sony", model: "α7R VI", format: "ff" },
  { brand: "Sony", model: "α7R V", format: "ff" },
  { brand: "Sony", model: "α7 V", format: "ff" },
  { brand: "Sony", model: "α7 IV", format: "ff" },
  { brand: "Sony", model: "α7C II", format: "ff" },
  { brand: "Sony", model: "α7S III", format: "ff" },
  { brand: "Sony", model: "α9 III", format: "ff" },
  { brand: "Sony", model: "ZV-E1", format: "ff" },
  { brand: "Sony", model: "FX3", format: "ff" },
  { brand: "Sony", model: "FX6", format: "ff" },
  { brand: "Sony", model: "α6700", format: "aps_c" },
  { brand: "Sony", model: "α6600", format: "aps_c" },
  { brand: "Sony", model: "α6400", format: "aps_c" },
  { brand: "Sony", model: "α6100", format: "aps_c" },
  { brand: "Sony", model: "ZV-E10 II", format: "aps_c" },
  { brand: "Sony", model: "RX100 VII", format: "one_inch" },
  { brand: "Sony", model: "RX10 IV", format: "one_inch" },
  { brand: "Sony", model: "ZV-1", format: "one_inch" },

  // Nikon
  { brand: "Nikon", model: "Z 9", format: "ff" },
  { brand: "Nikon", model: "Z 8", format: "ff" },
  { brand: "Nikon", model: "Z 7 II", format: "ff" },
  { brand: "Nikon", model: "Z 6 III", format: "ff" },
  { brand: "Nikon", model: "Z 6II", format: "ff" },
  { brand: "Nikon", model: "Z 5", format: "ff" },
  { brand: "Nikon", model: "Z f", format: "ff" },
  { brand: "Nikon", model: "D850", format: "ff" },
  { brand: "Nikon", model: "D780", format: "ff" },
  { brand: "Nikon", model: "Z 50II", format: "aps_c" },
  { brand: "Nikon", model: "Z 50", format: "aps_c" },
  { brand: "Nikon", model: "Z fc", format: "aps_c" },
  { brand: "Nikon", model: "Z 30", format: "aps_c" },
  { brand: "Nikon", model: "D500", format: "aps_c" },
  { brand: "Nikon", model: "D7500", format: "aps_c" },
  { brand: "Nikon", model: "D3500", format: "aps_c" },
  { brand: "Nikon", model: "1 V3", format: "one_inch" },
  { brand: "Nikon", model: "1 J5", format: "one_inch" },

  // Fujifilm
  { brand: "Fujifilm", model: "GFX 100 II", format: "mf_44x33" },
  { brand: "Fujifilm", model: "GFX 100S II", format: "mf_44x33" },
  { brand: "Fujifilm", model: "GFX 50S II", format: "mf_44x33" },
  { brand: "Fujifilm", model: "GFX 50R", format: "mf_44x33" },
  { brand: "Fujifilm", model: "GFX 100RF", format: "mf_44x33" },
  { brand: "Fujifilm", model: "X-H2S", format: "aps_c" },
  { brand: "Fujifilm", model: "X-H2", format: "aps_c" },
  { brand: "Fujifilm", model: "X-T5", format: "aps_c" },
  { brand: "Fujifilm", model: "X-T50", format: "aps_c" },
  { brand: "Fujifilm", model: "X-T30 II", format: "aps_c" },
  { brand: "Fujifilm", model: "X-S20", format: "aps_c" },
  { brand: "Fujifilm", model: "X-S10", format: "aps_c" },
  { brand: "Fujifilm", model: "X-E5", format: "aps_c" },
  { brand: "Fujifilm", model: "X-E4", format: "aps_c" },
  { brand: "Fujifilm", model: "X-Pro3", format: "aps_c" },
  { brand: "Fujifilm", model: "X100VI", format: "aps_c" },
  { brand: "Fujifilm", model: "X100V", format: "aps_c" },
  { brand: "Fujifilm", model: "X-M5", format: "aps_c" },
  { brand: "Fujifilm", model: "XF10", format: "aps_c" },

  // Panasonic Lumix
  { brand: "Panasonic", model: "S1H", format: "ff" },
  { brand: "Panasonic", model: "S1R", format: "ff" },
  { brand: "Panasonic", model: "S1", format: "ff" },
  { brand: "Panasonic", model: "S5 II", format: "ff" },
  { brand: "Panasonic", model: "S5IIX", format: "ff" },
  { brand: "Panasonic", model: "S5", format: "ff" },
  { brand: "Panasonic", model: "S9", format: "ff" },
  { brand: "Panasonic", model: "GH7", format: "mft" },
  { brand: "Panasonic", model: "G9 II", format: "mft" },
  { brand: "Panasonic", model: "G100", format: "mft" },
  { brand: "Panasonic", model: "GX9", format: "mft" },
  { brand: "Panasonic", model: "LX100 II", format: "mft" },
  { brand: "Panasonic", model: "TZ200 (ZS200)", format: "one_inch" },

  // OM System (Olympus)
  { brand: "OM System", model: "OM-1 Mark II", format: "mft" },
  { brand: "OM System", model: "OM-5", format: "mft" },
  { brand: "OM System", model: "E-M1 Mark III", format: "mft" },
  { brand: "OM System", model: "E-M5 Mark III", format: "mft" },
  { brand: "OM System", model: "E-M10 Mark IV", format: "mft" },
  { brand: "OM System", model: "TG-7", format: "one_2_3" },

  // Pentax (Ricoh)
  { brand: "Pentax", model: "K-1 Mark II", format: "ff" },
  { brand: "Pentax", model: "K-3 Mark III", format: "aps_c" },
  { brand: "Pentax", model: "KP", format: "aps_c" },
  { brand: "Pentax", model: "645Z", format: "mf_44x33" },
  { brand: "Pentax", model: "Q7", format: "one_1_7" },

  // Leica
  { brand: "Leica", model: "M11", format: "ff" },
  { brand: "Leica", model: "M10", format: "ff" },
  { brand: "Leica", model: "Q3", format: "ff" },
  { brand: "Leica", model: "SL3", format: "ff" },
  { brand: "Leica", model: "CL", format: "aps_c" },
  { brand: "Leica", model: "TL2", format: "aps_c" },
  { brand: "Leica", model: "D-Lux 7", format: "mft" },
  { brand: "Leica", model: "C-Lux", format: "one_inch" },
  { brand: "Leica", model: "S3", format: "mf_leica_s" },

  // Hasselblad
  { brand: "Hasselblad", model: "X2D 100C", format: "mf_44x33" },
  { brand: "Hasselblad", model: "X1D II 50C", format: "mf_44x33" },
  { brand: "Hasselblad", model: "907X 50C", format: "mf_44x33" },
  { brand: "Hasselblad", model: "H6D-100c", format: "mf_54x40" },

  // Phase One
  { brand: "Phase One", model: "IQ4 150MP", format: "mf_54x40" },
  { brand: "Phase One", model: "IQ180", format: "mf_54x40" },

  // Sigma
  { brand: "Sigma", model: "fp", format: "ff" },
  { brand: "Sigma", model: "fp L", format: "ff" },
  { brand: "Sigma", model: "DP2 Quattro", format: "aps_c_foveon" },
  { brand: "Sigma", model: "DP3 Merrill", format: "aps_c_foveon" },

  // DJI
  { brand: "DJI", model: "Osmo Pocket 3", format: "one_inch" },
  { brand: "DJI", model: "Mavic 3", format: "mft" },

  // Blackmagic Design
  { brand: "Blackmagic", model: "Pocket Cinema Camera 4K", format: "mft" },
];

export const BRANDS = [...new Set(BODIES.map((b) => b.brand))];
