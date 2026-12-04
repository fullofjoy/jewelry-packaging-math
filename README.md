# jewelry-packaging-math

[![License: MIT](https://img.shields.io/badge/License-MIT-1A1816.svg)](./LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D18-brightgreen.svg)](https://nodejs.org/)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-blue.svg)](#installation)

**Zero-dependency jewelry packaging engineering math engine** (ESM + TypeScript definitions) for dimensional pouch clearance, ASTM B809-95 anti-tarnish textile evaluation, and small-batch DDP landed unit economics.

Powers the interactive packaging calculators at **[Atelier Pouch](https://atelierpouch.com/tools/jewelry-pouch-size-calculator)**.

---

## Core Engineering Formulas

### 1. Three-Dimensional Usable Pouch Clearance

Exterior cut dimensions of a fabric jewelry pouch do not equal usable interior capacity. Perimeter stitching consumes side width, while closure mechanics consume vertical headroom:

$$\text{Usable Height}_{\text{envelope snap}} = H_{\text{exterior}} - 12\text{ mm}$$

$$\text{Usable Height}_{\text{drawstring}} = H_{\text{exterior}} - 20\text{ mm}$$

For 3D jewelry items (high-prong solitaire rings, rigid cuffs, watch cases), an additional volume allowance (`ceil(depthMm × 0.6)`) is added before matching against standard production dies:

| Standard Cut Size | Inches | Envelope Snap Usable (`-8W / -12H`) | Drawstring Usable (`-10W / -20H`) | Unit Tare Weight | Typical Jewelry SKUs |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **`70 × 70 mm`** | `2.75" × 2.75"` | `62 × 58 mm` | `60 × 50 mm` | `11.5 g` | Solitaire rings, wedding bands, stud earrings |
| **`80 × 80 mm`** | `3.15" × 3.15"` | `72 × 68 mm` | `70 × 60 mm` | `16.2 g` | 16–18" pendant chains, drop earrings, ring sets |
| **`100 × 100 mm`** | `3.94" × 3.94"` | `92 × 88 mm` | `90 × 80 mm` | `22.8 g` | Rigid wire bangles, cuff bracelets, 36–44 mm watches |
| **`90 × 120 mm`** | `3.54" × 4.72"` | `82 × 108 mm` | `80 × 100 mm` | `24.0 g` | 20–24" heavy chains, pearl chokers, bridal sets |

### 2. ASTM B809-95 Anti-Tarnish & Alloy Safety Model

Accelerated humid sulfur vapor testing (**ASTM B809-95**: `50°C ± 1°C`, `85% RH`, `48 hours`) evaluates whether packaging textiles off-gas trace hydrogen sulfide (H₂S) or acidic residues:

| Textile Substrate | Elemental Sulfur | pH Range | ASTM B809-95 | Prong Lint | Pearl Breathability |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **`microfiber_320gsm`** (320 GSM Suede) | `0.00%` | `6.8–7.2` | Pass | Zero (Planar) | Breathable |
| **`velvet_400gsm`** (400 GSM Velvet) | `0.00%` | `6.8–7.0` | Pass | Zero (Ultrasonic) | Breathable |
| **`standard_felt`** (Flocked Felt) | Trace Sulfides | `5.0–5.6` | Fail | Sheds lint | Breathable |
| **`unbleached_cotton`** | Trace | `6.0–6.5` | Fail | Coarse fibers | Breathable |
| **`poly_zip_bag`** (LDPE) | Inert | `7.0` | N/A | Zero | Airtight (dehydrates pearls) |

### 3. DDP Landed Unit Economics & USPS Mailer Weight Savings

Models 50–1,000+ pc all-inclusive Delivered Duty Paid (DDP) unit costs (`$0.00` CNC brass plate mold fee) and compares parcel weight and postage against a conventional 18 mm rigid cardboard gift box (`~72 g` packed vs. `~16 g` flat microfiber pouch inside a padded bubble mailer).

---

## Installation

```bash
npm install jewelry-packaging-math
```

Or run the zero-dependency test suite directly from source (Node.js ≥ 18):

```bash
npm test
```

---

## Usage Examples

```js
import {
  calculateUsablePouchClearance,
  evaluateTarnishRisk,
  estimateLandedPouchUnitEconomics,
} from 'jewelry-packaging-math';

// 1. Check 3D clearance & recommend standard pouch size
const fit = calculateUsablePouchClearance({
  widthMm: 58,
  heightMm: 62,
  depthMm: 6,
  closure: 'envelope_snap', // -12 mm flap deduction (-20 mm for 'drawstring')
});
// => { recommendedSize: '80x80mm', usableWidthMm: 72, usableHeightMm: 68, ... }

// 2. Evaluate ASTM B809-95 tarnish & scratch risk
const audit = evaluateTarnishRisk({
  metal: '925_silver',
  fabric: 'microfiber_320gsm',
});
// => { astmB809Compliant: true, phNeutral: true, riskLevel: 'low', score: 100, ... }

// 3. Model 100-pc DDP unit cost + USPS mailer savings vs 18 mm rigid box
const econ = estimateLandedPouchUnitEconomics({
  qty: 100,
  style: 'microfiber_snap',
  size: '80x80mm',
  includeCloth: true,
});
// => { unitPriceDdpUsd: 1.28, totalOrderDdpUsd: 128, moldFeeUsd: 0, ... }
```

---

## Interactive Calculators & Technical Specifications

- **Interactive Pouch Size Calculator**: [atelierpouch.com/tools/jewelry-pouch-size-calculator](https://atelierpouch.com/tools/jewelry-pouch-size-calculator)
- **Anti-Tarnish Metallurgy & Wholesale Specs (ASTM B809-95)**: [atelierpouch.com/anti-tarnish-jewelry-pouches](https://atelierpouch.com/anti-tarnish-jewelry-pouches)
- **Envelope vs. Drawstring Jewelry Dust Bags Matrix**: [atelierpouch.com/jewelry-dust-bags](https://atelierpouch.com/jewelry-dust-bags)
- **Anti-Scratch Travel, Watch & Bracelet Pouch Specs**: [atelierpouch.com/jewelry-travel-pouches](https://atelierpouch.com/jewelry-travel-pouches)
- **Double-Cord Drawstring Bag Sizing (`-20 mm` Cinch Rule)**: [atelierpouch.com/drawstring-jewelry-pouches](https://atelierpouch.com/drawstring-jewelry-pouches)
- **Treated Silver Polishing Cloth Chemistry & Care Guide**: [atelierpouch.com/blog/can-you-wash-jewelry-polishing-cloth](https://atelierpouch.com/blog/can-you-wash-jewelry-polishing-cloth)

---

## License

[MIT](./LICENSE) — Aeterna Paws Memorials LLC / Atelier Pouch.
