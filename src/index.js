/**
 * jewelry-packaging-math
 * Zero-dependency engineering math engine for fine jewelry packaging:
 *   1. 3D pouch internal clearance & size recommendation (snap -12mm / drawstring -20mm)
 *   2. ASTM B809-95 sulfur & pH 6.8-7.2 tarnish risk evaluation across alloys & textiles
 *   3. 50-1,000 pc DDP landed unit economics & USPS padded-mailer vs 18mm rigid-box savings
 */

export const CLOSURE_SPECS = Object.freeze({
  envelope_snap: Object.freeze({
    key: 'envelope_snap',
    label: 'Concealed Covered-Snap Envelope',
    heightDeductionMm: 12,
    widthDeductionMm: 8,
    minClearancePaddingMm: 4,
    packedThicknessMm: 10,
  }),
  drawstring: Object.freeze({
    key: 'drawstring',
    label: 'Double-Cord Drawstring Bag',
    heightDeductionMm: 20,
    widthDeductionMm: 10,
    minClearancePaddingMm: 5,
    packedThicknessMm: 18,
  }),
});

export const STANDARD_POUCH_SIZES = Object.freeze([
  Object.freeze({
    code: '70x70mm',
    label: '70 × 70 mm (2.75" × 2.75")',
    widthMm: 70,
    heightMm: 70,
    preferredClosures: ['envelope_snap'],
    tareWeightG: 11.5,
    sizeModifierUsd: -0.02,
    typicalSkus: ['Solitaire rings', 'Wedding bands', 'Stud earrings', 'Huggie hoops'],
  }),
  Object.freeze({
    code: '80x80mm',
    label: '80 × 80 mm (3.15" × 3.15")',
    widthMm: 80,
    heightMm: 80,
    preferredClosures: ['envelope_snap'],
    tareWeightG: 16.2,
    sizeModifierUsd: 0.0,
    typicalSkus: ['16-18" pendant chains', 'Drop earrings', 'Stacking ring sets', 'Delicate tennis bracelets'],
  }),
  Object.freeze({
    code: '100x100mm',
    label: '100 × 100 mm (3.94" × 3.94")',
    widthMm: 100,
    heightMm: 100,
    preferredClosures: ['envelope_snap', 'drawstring'],
    tareWeightG: 22.8,
    sizeModifierUsd: 0.08,
    typicalSkus: ['Rigid wire bangles', 'Cuff bracelets', '36-44mm wristwatches', 'Statement cocktail rings'],
  }),
  Object.freeze({
    code: '90x120mm',
    label: '90 × 120 mm (3.54" × 4.72")',
    widthMm: 90,
    heightMm: 120,
    preferredClosures: ['drawstring', 'envelope_snap'],
    tareWeightG: 24.0,
    sizeModifierUsd: 0.14,
    typicalSkus: ['20-24" heavy chains', 'Pearl chokers', 'Watch heads & straps', 'Bridal gift suites'],
  }),
]);

export const FABRIC_PROFILES = Object.freeze({
  microfiber_320gsm: Object.freeze({
    key: 'microfiber_320gsm',
    label: '320 GSM Sulfur-Free Double-Brushed Microfiber Suede',
    gsm: 320,
    sulfurFree: true,
    astmB809Pass: true,
    phMin: 6.8,
    phMax: 7.2,
    breathable: true,
    lintFree: true,
    isoCrockingGrade: '4-5',
    defaultSnapCovered: true,
  }),
  velvet_400gsm: Object.freeze({
    key: 'velvet_400gsm',
    label: '400 GSM Ultrasonic-Sealed Italian Plush Velvet',
    gsm: 400,
    sulfurFree: true,
    astmB809Pass: true,
    phMin: 6.8,
    phMax: 7.0,
    breathable: true,
    lintFree: true,
    isoCrockingGrade: '4-5',
    defaultSnapCovered: false,
  }),
  standard_felt: Object.freeze({
    key: 'standard_felt',
    label: 'Conventional Sulfur-Cured Felt / Flocked Velveteen',
    gsm: 180,
    sulfurFree: false,
    astmB809Pass: false,
    phMin: 5.0,
    phMax: 5.6,
    breathable: true,
    lintFree: false,
    isoCrockingGrade: '2-3',
    defaultSnapCovered: false,
  }),
  unbleached_cotton: Object.freeze({
    key: 'unbleached_cotton',
    label: 'Unbleached Cotton / Raw Linen Drawstring',
    gsm: 160,
    sulfurFree: false,
    astmB809Pass: false,
    phMin: 6.0,
    phMax: 6.5,
    breathable: true,
    lintFree: false,
    isoCrockingGrade: '3-4',
    defaultSnapCovered: false,
  }),
  poly_zip_bag: Object.freeze({
    key: 'poly_zip_bag',
    label: 'Airtight LDPE Plastic Poly Zip Bag',
    gsm: 0,
    sulfurFree: true,
    astmB809Pass: false,
    phMin: 7.0,
    phMax: 7.0,
    breathable: false,
    lintFree: true,
    isoCrockingGrade: 'N/A',
    defaultSnapCovered: false,
  }),
});

export const METAL_PROFILES = Object.freeze({
  '925_silver': Object.freeze({
    key: '925_silver',
    label: '925 Sterling Silver',
    mohsRange: [2.5, 3.0],
    sulfurSensitivity: 'critical',
    needsBreathability: false,
    needsCoveredSnap: true,
  }),
  gold_vermeil: Object.freeze({
    key: 'gold_vermeil',
    label: '18K Gold Vermeil (2.5 µm over 925 Silver)',
    mohsRange: [2.5, 3.0],
    sulfurSensitivity: 'high',
    needsBreathability: false,
    needsCoveredSnap: true,
  }),
  '18k_gold': Object.freeze({
    key: '18k_gold',
    label: '18K Solid Gold',
    mohsRange: [2.5, 3.0],
    sulfurSensitivity: 'low',
    needsBreathability: false,
    needsCoveredSnap: true,
  }),
  pearls: Object.freeze({
    key: 'pearls',
    label: 'Cultured Pearls & Organic Opals',
    mohsRange: [2.5, 4.5],
    sulfurSensitivity: 'moderate',
    needsBreathability: true,
    needsCoveredSnap: true,
  }),
});

function round2(n) {
  return Math.round(n * 100) / 100;
}

function normalizeClosure(closure) {
  const raw = String(closure || 'envelope_snap').trim().toLowerCase();
  if (raw === 'snap' || raw === 'envelope' || raw === 'covered_snap' || raw === 'envelope_snap') {
    return CLOSURE_SPECS.envelope_snap;
  }
  if (raw === 'drawstring' || raw === 'cinch' || raw === 'ribbon') {
    return CLOSURE_SPECS.drawstring;
  }
  throw new RangeError(`Unsupported closure "${closure}". Use "envelope_snap" or "drawstring".`);
}

function assertPositiveNumber(value, fieldName) {
  if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0) {
    throw new RangeError(`${fieldName} must be a positive finite number.`);
  }
}

/**
 * Calculates usable internal 3D pouch clearance after closure deductions
 * (envelope snap: -12 mm height / -8 mm width; drawstring: -20 mm height / -10 mm width)
 * and recommends the smallest production pouch SKU (70x70, 80x80, 100x100, or 90x120mm).
 *
 * @param {object} input
 * @param {number} input.widthMm - Exterior pouch width OR jewelry item width in mm
 * @param {number} input.heightMm - Exterior pouch height OR jewelry item height in mm
 * @param {number} [input.depthMm=0] - Optional 3D thickness/height of jewelry piece in mm
 * @param {'envelope_snap'|'covered_snap'|'snap'|'drawstring'} [input.closure='envelope_snap']
 * @param {'pouch'|'item'} [input.mode='item'] - Treat widthMm/heightMm as 'item' (default) to recommend pouch size, or 'pouch' to compute net interior of an existing cut pattern
 */
export function calculateUsablePouchClearance({
  widthMm,
  heightMm,
  depthMm = 0,
  closure = 'envelope_snap',
  mode = 'item',
} = {}) {
  assertPositiveNumber(widthMm, 'widthMm');
  assertPositiveNumber(heightMm, 'heightMm');
  if (typeof depthMm !== 'number' || !Number.isFinite(depthMm) || depthMm < 0) {
    throw new RangeError('depthMm must be a non-negative finite number.');
  }

  const spec = normalizeClosure(closure);
  const depthAllowanceMm = depthMm > 0 ? Math.ceil(depthMm * 0.6) : 0;

  // Net interior clearance if widthMm x heightMm is evaluated as an exterior pouch cut pattern
  const usableWidthIfPouchMm = Math.max(0, round2(widthMm - spec.widthDeductionMm));
  const usableHeightIfPouchMm = Math.max(0, round2(heightMm - spec.heightDeductionMm));

  // Minimum exterior pouch dimensions required to house an item of widthMm x heightMm x depthMm
  const requiredExteriorWidthMm = round2(
    widthMm + depthAllowanceMm + spec.widthDeductionMm + spec.minClearancePaddingMm
  );
  const requiredExteriorHeightMm = round2(
    heightMm + depthAllowanceMm + spec.heightDeductionMm + spec.minClearancePaddingMm
  );

  // Recommend smallest standard SKU whose net interior fits the item (or matches cut pattern)
  const targetWidth = mode === 'pouch' ? usableWidthIfPouchMm : widthMm + depthAllowanceMm;
  const targetHeight = mode === 'pouch' ? usableHeightIfPouchMm : heightMm + depthAllowanceMm;

  const candidates = STANDARD_POUCH_SIZES.map((sz) => {
    const netW = sz.widthMm - spec.widthDeductionMm;
    const netH = sz.heightMm - spec.heightDeductionMm;
    const fitsDirect = netW >= targetWidth && netH >= targetHeight;
    const fitsRotated = netW >= targetHeight && netH >= targetWidth;
    return {
      ...sz,
      usableWidthMm: netW,
      usableHeightMm: netH,
      fits: fitsDirect || fitsRotated,
      rotatedFit: !fitsDirect && fitsRotated,
      areaMm2: sz.widthMm * sz.heightMm,
    };
  });

  // Prefer closure-native sizes when fitting (e.g. 90x120mm for drawstring), smallest area first
  const fitting = candidates
    .filter((c) => c.fits)
    .sort((a, b) => {
      const aPref = a.preferredClosures.includes(spec.key) ? 0 : 1;
      const bPref = b.preferredClosures.includes(spec.key) ? 0 : 1;
      if (aPref !== bPref) return aPref - bPref;
      return a.areaMm2 - b.areaMm2;
    });

  const best = fitting[0] || null;

  return {
    closure: spec.key,
    closureLabel: spec.label,
    heightDeductionMm: spec.heightDeductionMm,
    widthDeductionMm: spec.widthDeductionMm,
    depthAllowanceMm,
    usableWidthMm: mode === 'pouch' ? usableWidthIfPouchMm : (best ? best.usableWidthMm : null),
    usableHeightMm: mode === 'pouch' ? usableHeightIfPouchMm : (best ? best.usableHeightMm : null),
    requiredExteriorWidthMm,
    requiredExteriorHeightMm,
    recommendedSize: best ? best.code : 'custom_oversize',
    recommendedLabel: best ? best.label : `Custom >= ${Math.ceil(requiredExteriorWidthMm)}×${Math.ceil(requiredExteriorHeightMm)} mm`,
    tareWeightG: best ? best.tareWeightG : null,
    rotatedFit: best ? best.rotatedFit : false,
    standardMatrix: candidates.map(({ code, usableWidthMm, usableHeightMm, fits }) => ({
      code,
      usableWidthMm,
      usableHeightMm,
      fits,
    })),
  };
}

/**
 * Evaluates sulfur tarnish, pH corrosion, moisture, and scratch risk for a metal + fabric pairing
 * against ASTM B809-95 (50 C, 85% RH, 48h humid sulfur vapor) and pH 6.8-7.2 neutral textile specs.
 *
 * @param {object} input
 * @param {'925_silver'|'gold_vermeil'|'18k_gold'|'pearls'} input.metal
 * @param {'microfiber_320gsm'|'velvet_400gsm'|'standard_felt'|'unbleached_cotton'|'poly_zip_bag'} input.fabric
 * @param {boolean} [input.exposedMetalSnap=false]
 */
export function evaluateTarnishRisk({ metal, fabric, exposedMetalSnap = false } = {}) {
  const metalProfile = METAL_PROFILES[String(metal || '').trim()];
  if (!metalProfile) {
    throw new RangeError(
      `Unsupported metal "${metal}". Use one of: ${Object.keys(METAL_PROFILES).join(', ')}.`
    );
  }
  const fabricProfile = FABRIC_PROFILES[String(fabric || '').trim()];
  if (!fabricProfile) {
    throw new RangeError(
      `Unsupported fabric "${fabric}". Use one of: ${Object.keys(FABRIC_PROFILES).join(', ')}.`
    );
  }

  let score = 100;
  const risks = [];
  const recommendations = [];

  // 1. Sulfur off-gassing & ASTM B809-95 compliance
  if (!fabricProfile.sulfurFree) {
    if (metalProfile.sulfurSensitivity === 'critical') {
      score -= 60;
      risks.push('Trace elemental sulfur and latex adhesives trigger silver sulfide (Ag2S) blackening on 925 sterling silver within 2-4 weeks.');
    } else if (metalProfile.sulfurSensitivity === 'high') {
      score -= 50;
      risks.push('Sulfur vapors penetrate micro-pores in 2.5 µm gold vermeil and oxidize the sterling core.');
    } else if (metalProfile.sulfurSensitivity === 'moderate') {
      score -= 25;
      risks.push('Acidic residual dyes/bleaches dull organic pearl nacre over prolonged storage.');
    } else {
      score -= 10;
      risks.push('Trace sulfur can tarnish copper/silver alloying elements in 18K gold over humid storage.');
    }
  }

  // 2. Neutral pH 6.8-7.2 check
  const phNeutral = fabricProfile.phMin >= 6.8 && fabricProfile.phMax <= 7.2;
  if (!phNeutral) {
    score -= 15;
    risks.push(`Fabric pH (${fabricProfile.phMin}-${fabricProfile.phMax}) falls outside the pH 6.8-7.2 archival neutral band.`);
  }

  // 3. Organic gemstone breathability (pearls / opals vs airtight poly bags)
  if (metalProfile.needsBreathability && !fabricProfile.breathable) {
    score -= 55;
    risks.push('Airtight LDPE plastic traps condensation or dehydrates organic pearl nacre and opals.');
  }

  // 4. Prong lint shedding
  if (!fabricProfile.lintFree) {
    score -= 10;
    risks.push('Cut-pile or coarse fibers shed micro-lint that snags diamond pavé prongs and clasps.');
  }

  // 5. Exposed interior metal hardware scratch hazard (Mohs 2.5-3.0)
  if (exposedMetalSnap && metalProfile.needsCoveredSnap) {
    score -= 25;
    risks.push(`Exposed steel/brass snap rivets (3.5-5.5 Mohs) scratch ${metalProfile.label} (${metalProfile.mohsRange.join('-')} Mohs) during transit.`);
  }

  score = Math.max(0, Math.min(100, score));
  const riskLevel = score >= 85 ? 'low' : score >= 55 ? 'moderate' : 'high';

  const recommendedFabric =
    metalProfile.key === 'pearls' || metalProfile.key === '925_silver' || metalProfile.key === 'gold_vermeil'
      ? 'microfiber_320gsm'
      : 'microfiber_320gsm_or_velvet_400gsm';

  if (riskLevel !== 'low') {
    recommendations.push(
      'Switch to ASTM B809-95 certified 320 GSM sulfur-free microfiber suede (0.00% sulfur, pH 6.8-7.2) or 400 GSM ultrasonic-sealed velvet.'
    );
  }
  if (metalProfile.needsCoveredSnap) {
    recommendations.push('Specify a 1.4 mm fabric-wrapped concealed internal snap (0 mm exposed hardware) for scratch protection.');
  }
  if (metalProfile.key === '925_silver') {
    recommendations.push('Pair with dry chemically treated 80×80 mm silver polishing cloths (never wash treated cloths).');
  }
  if (metalProfile.key === 'pearls') {
    recommendations.push('Avoid airtight poly zip bags and chemically treated silver cloths on organic pearl nacre.');
  }

  return {
    metal: metalProfile.key,
    metalLabel: metalProfile.label,
    fabric: fabricProfile.key,
    fabricLabel: fabricProfile.label,
    astmB809Compliant: fabricProfile.astmB809Pass,
    phNeutral,
    phRange: `${fabricProfile.phMin.toFixed(1)}-${fabricProfile.phMax.toFixed(1)}`,
    score,
    riskLevel,
    risks,
    recommendedFabric,
    recommendations,
  };
}

/**
 * Computes 50-1,000+ pc all-inclusive DDP unit economics ($0 CNC brass mold fee)
 * and estimates USPS bubble-mailer postage & packaging savings vs an 18 mm rigid box.
 *
 * @param {object} input
 * @param {number} input.qty - Order quantity (>= 50 MOQ)
 * @param {'microfiber_snap'|'velvet_drawstring'|'folding_4pocket'|'anti_tarnish_insert'} [input.style='microfiber_snap']
 * @param {'70x70mm'|'80x80mm'|'100x100mm'|'90x120mm'} [input.size='80x80mm']
 * @param {boolean} [input.includeCloth=false] - Add boxed 8x8cm treated polishing cloth (+$0.29/pc)
 */
export function estimateLandedPouchUnitEconomics({
  qty,
  style = 'microfiber_snap',
  size = '80x80mm',
  includeCloth = false,
} = {}) {
  if (typeof qty !== 'number' || !Number.isInteger(qty) || qty < 50) {
    throw new RangeError('qty must be an integer >= 50 (minimum order quantity is 50 pieces).');
  }

  const baseUnitUsd =
    qty <= 50 ? 1.38 :
    qty <= 100 ? 0.99 :
    qty <= 200 ? 0.85 :
    qty <= 300 ? 0.76 :
    qty <= 500 ? 0.70 :
    0.60;

  const STYLE_MODIFIERS = {
    microfiber_snap: { addUsd: 0.0, tareWeightG: 16.2, label: '320 GSM Covered-Snap Microfiber Envelope' },
    velvet_drawstring: { addUsd: 0.05, tareWeightG: 20.0, label: '400 GSM Plush Velvet Drawstring Bag' },
    folding_4pocket: { addUsd: 0.22, tareWeightG: 15.0, label: '4-Pocket Accordion Folding Suede Wallet' },
    anti_tarnish_insert: { addUsd: 0.35, tareWeightG: 20.2, label: '80×80 mm Envelope + 60×60 mm Dual-Slit Insert Pad' },
  };

  const styleInfo = STYLE_MODIFIERS[String(style || '').trim()];
  if (!styleInfo) {
    throw new RangeError(
      `Unsupported style "${style}". Use one of: ${Object.keys(STYLE_MODIFIERS).join(', ')}.`
    );
  }

  const sizeInfo = STANDARD_POUCH_SIZES.find((s) => s.code === size);
  if (!sizeInfo) {
    throw new RangeError(
      `Unsupported size "${size}". Use one of: ${STANDARD_POUCH_SIZES.map((s) => s.code).join(', ')}.`
    );
  }

  // Fixed folding_4pocket silhouette ignores square size modifier
  const sizeModifierUsd = style === 'folding_4pocket' ? 0.0 : sizeInfo.sizeModifierUsd;
  const clothModifierUsd = includeCloth ? 0.29 : 0.0;
  const moldFeeUsd = 0.0;

  const unitPriceDdpUsd = round2(baseUnitUsd + styleInfo.addUsd + sizeModifierUsd + clothModifierUsd);
  const totalOrderDdpUsd = round2(unitPriceDdpUsd * qty);

  // Comparative USPS shipping & packaging economics vs a standard 18 mm rigid cardboard jewelry box
  // Rigid box + outer carton typically weighs ~72g and costs ~$2.20 packaging + ~$5.45 USPS Ground Advantage parcel
  // Flat pouch (~16g) + #000 bubble mailer (~12g) weighs ~28g (under 2 oz tier) and ships ~$4.15 USPS Ground Advantage
  const pouchTareG = style === 'folding_4pocket' ? 15.0 : sizeInfo.tareWeightG + (includeCloth ? 4.5 : 0);
  const rigidBoxWeightG = 72.0;
  const weightSavedPerShipmentG = round2(Math.max(0, rigidBoxWeightG - pouchTareG));

  const rigidBoxUnitCostUsd = 2.20;
  const rigidBoxUspsPostageUsd = 5.45;
  const pouchMailerUspsPostageUsd = 4.15;
  const bubbleMailerCostUsd = 0.14;

  const postageSavingsPerUnitUsd = round2(rigidBoxUspsPostageUsd - pouchMailerUspsPostageUsd);
  const packagingSavingsPerUnitUsd = round2(rigidBoxUnitCostUsd - (unitPriceDdpUsd + bubbleMailerCostUsd));
  const netSavingsPerShipmentUsd = round2(postageSavingsPerUnitUsd + packagingSavingsPerUnitUsd);
  const totalBatchSavingsUsd = round2(netSavingsPerShipmentUsd * qty);

  return {
    qty,
    style,
    styleLabel: styleInfo.label,
    size: style === 'folding_4pocket' ? '45x50mm_folded' : size,
    includeCloth: Boolean(includeCloth),
    moldFeeUsd,
    ddpIncluded: true,
    baseUnitUsd,
    styleModifierUsd: styleInfo.addUsd,
    sizeModifierUsd,
    clothModifierUsd,
    unitPriceDdpUsd,
    totalOrderDdpUsd,
    comparisonVsRigidBox18mm: {
      pouchTareWeightG: round2(pouchTareG),
      rigidBoxWeightG,
      weightSavedPerShipmentG,
      postageSavingsPerUnitUsd,
      packagingSavingsPerUnitUsd,
      netSavingsPerShipmentUsd,
      totalBatchSavingsUsd,
    },
  };
}
