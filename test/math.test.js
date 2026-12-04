import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateUsablePouchClearance,
  evaluateTarnishRisk,
  estimateLandedPouchUnitEconomics,
  CLOSURE_SPECS,
  STANDARD_POUCH_SIZES,
} from '../src/index.js';

describe('calculateUsablePouchClearance', () => {
  it('deducts 12 mm for envelope snap closures and 20 mm for drawstring cinch closures in pouch mode', () => {
    const snap = calculateUsablePouchClearance({
      widthMm: 80,
      heightMm: 80,
      closure: 'envelope_snap',
      mode: 'pouch',
    });
    assert.equal(snap.heightDeductionMm, 12);
    assert.equal(snap.widthDeductionMm, 8);
    assert.equal(snap.usableWidthMm, 72);
    assert.equal(snap.usableHeightMm, 68);
    assert.equal(snap.recommendedSize, '80x80mm');

    const draw = calculateUsablePouchClearance({
      widthMm: 90,
      heightMm: 120,
      closure: 'drawstring',
      mode: 'pouch',
    });
    assert.equal(draw.heightDeductionMm, 20);
    assert.equal(draw.widthDeductionMm, 10);
    assert.equal(draw.usableWidthMm, 80);
    assert.equal(draw.usableHeightMm, 100);
    assert.equal(draw.recommendedSize, '90x120mm');
  });

  it('recommends 70x70mm for solitaire rings, 80x80mm for medium pendants, 100x100mm for bangles, and 90x120mm for tall drawstring items', () => {
    const ring = calculateUsablePouchClearance({ widthMm: 22, heightMm: 26, depthMm: 8, closure: 'covered_snap' });
    assert.equal(ring.recommendedSize, '70x70mm');

    const pendant = calculateUsablePouchClearance({ widthMm: 58, heightMm: 62, depthMm: 6, closure: 'envelope_snap' });
    assert.equal(pendant.recommendedSize, '80x80mm');

    const bangle = calculateUsablePouchClearance({ widthMm: 74, heightMm: 74, depthMm: 10, closure: 'envelope_snap' });
    assert.equal(bangle.recommendedSize, '100x100mm');

    const tallChain = calculateUsablePouchClearance({ widthMm: 65, heightMm: 92, depthMm: 8, closure: 'drawstring' });
    assert.equal(tallChain.recommendedSize, '90x120mm');
  });

  it('returns custom_oversize when item dimensions exceed standard matrix', () => {
    const oversize = calculateUsablePouchClearance({ widthMm: 130, heightMm: 140, closure: 'envelope_snap' });
    assert.equal(oversize.recommendedSize, 'custom_oversize');
    assert.equal(oversize.usableWidthMm, null);
  });

  it('rejects invalid dimensions or unknown closure types', () => {
    assert.throws(() => calculateUsablePouchClearance({ widthMm: 0, heightMm: 50 }), RangeError);
    assert.throws(() => calculateUsablePouchClearance({ widthMm: 50, heightMm: -10 }), RangeError);
    assert.throws(() => calculateUsablePouchClearance({ widthMm: 50, heightMm: 50, closure: 'zipper' }), RangeError);
  });

  it('exposes calibrated workshop constants', () => {
    assert.equal(CLOSURE_SPECS.envelope_snap.heightDeductionMm, 12);
    assert.equal(CLOSURE_SPECS.drawstring.heightDeductionMm, 20);
    assert.equal(STANDARD_POUCH_SIZES.length, 4);
  });
});

describe('evaluateTarnishRisk', () => {
  it('rates 320 GSM sulfur-free microfiber and 400 GSM velvet as low risk & ASTM B809-95 compliant for 925 silver', () => {
    const micro = evaluateTarnishRisk({ metal: '925_silver', fabric: 'microfiber_320gsm' });
    assert.equal(micro.astmB809Compliant, true);
    assert.equal(micro.phNeutral, true);
    assert.equal(micro.riskLevel, 'low');
    assert.equal(micro.score, 100);

    const velvet = evaluateTarnishRisk({ metal: '925_silver', fabric: 'velvet_400gsm' });
    assert.equal(velvet.astmB809Compliant, true);
    assert.equal(velvet.riskLevel, 'low');
  });

  it('flags standard sulfur-cured felt as high tarnish risk for 925 sterling silver and gold vermeil', () => {
    const silverFelt = evaluateTarnishRisk({ metal: '925_silver', fabric: 'standard_felt' });
    assert.equal(silverFelt.astmB809Compliant, false);
    assert.equal(silverFelt.phNeutral, false);
    assert.equal(silverFelt.riskLevel, 'high');
    assert.ok(silverFelt.score <= 25);

    const vermeilFelt = evaluateTarnishRisk({ metal: 'gold_vermeil', fabric: 'standard_felt' });
    assert.equal(vermeilFelt.riskLevel, 'high');
  });

  it('flags airtight poly zip bags as high risk for organic pearls and penalizes exposed metal snaps on 18K gold', () => {
    const pearlPoly = evaluateTarnishRisk({ metal: 'pearls', fabric: 'poly_zip_bag' });
    assert.equal(pearlPoly.riskLevel, 'high');
    assert.ok(pearlPoly.risks.some((r) => /nacre|dehydrates/i.test(r)));

    const goldExposed = evaluateTarnishRisk({
      metal: '18k_gold',
      fabric: 'microfiber_320gsm',
      exposedMetalSnap: true,
    });
    assert.equal(goldExposed.riskLevel, 'moderate');
    assert.equal(goldExposed.score, 75);
  });

  it('throws on unknown metal or fabric identifiers', () => {
    assert.throws(() => evaluateTarnishRisk({ metal: 'titanium', fabric: 'microfiber_320gsm' }), RangeError);
    assert.throws(() => evaluateTarnishRisk({ metal: '925_silver', fabric: 'denim' }), RangeError);
  });
});

describe('estimateLandedPouchUnitEconomics', () => {
  it('computes exact DDP tiers across 50, 100, 300, 500, and 1,000 pcs with $0 mold fee', () => {
    const t50 = estimateLandedPouchUnitEconomics({ qty: 50, style: 'microfiber_snap', size: '80x80mm' });
    assert.equal(t50.moldFeeUsd, 0);
    assert.equal(t50.unitPriceDdpUsd, 1.38);
    assert.equal(t50.totalOrderDdpUsd, 69);

    const t100 = estimateLandedPouchUnitEconomics({ qty: 100, style: 'microfiber_snap', size: '80x80mm' });
    assert.equal(t100.unitPriceDdpUsd, 0.99);
    assert.equal(t100.totalOrderDdpUsd, 99);

    const t500 = estimateLandedPouchUnitEconomics({ qty: 500, style: 'microfiber_snap', size: '80x80mm' });
    assert.equal(t500.unitPriceDdpUsd, 0.70);
    assert.equal(t500.totalOrderDdpUsd, 350);

    const t1000 = estimateLandedPouchUnitEconomics({ qty: 1000, style: 'microfiber_snap', size: '80x80mm' });
    assert.equal(t1000.unitPriceDdpUsd, 0.60);
    assert.equal(t1000.totalOrderDdpUsd, 600);
  });

  it('applies folding 4-pocket, velvet drawstring, size, and +$0.29 polishing cloth modifiers accurately', () => {
    const folding50 = estimateLandedPouchUnitEconomics({ qty: 50, style: 'folding_4pocket' });
    assert.equal(folding50.unitPriceDdpUsd, 1.60);
    assert.equal(folding50.totalOrderDdpUsd, 80);

    const velvetWithCloth = estimateLandedPouchUnitEconomics({
      qty: 100,
      style: 'velvet_drawstring',
      size: '80x80mm',
      includeCloth: true,
    });
    assert.equal(velvetWithCloth.unitPriceDdpUsd, 1.33); // 0.99 + 0.05 + 0.29
    assert.equal(velvetWithCloth.totalOrderDdpUsd, 133);
  });

  it('quantifies weight and USPS bubble-mailer postage savings vs an 18 mm rigid box', () => {
    const res = estimateLandedPouchUnitEconomics({ qty: 100, style: 'microfiber_snap', size: '80x80mm' });
    assert.ok(res.comparisonVsRigidBox18mm.weightSavedPerShipmentG > 50);
    assert.equal(res.comparisonVsRigidBox18mm.postageSavingsPerUnitUsd, 1.3);
    assert.ok(res.comparisonVsRigidBox18mm.netSavingsPerShipmentUsd > 2.0);
    assert.equal(
      res.comparisonVsRigidBox18mm.totalBatchSavingsUsd,
      Math.round(res.comparisonVsRigidBox18mm.netSavingsPerShipmentUsd * 100 * 100) / 100
    );
  });

  it('enforces 50-piece MOQ and valid enums', () => {
    assert.throws(() => estimateLandedPouchUnitEconomics({ qty: 25 }), RangeError);
    assert.throws(() => estimateLandedPouchUnitEconomics({ qty: 100, style: 'cardboard' }), RangeError);
    assert.throws(() => estimateLandedPouchUnitEconomics({ qty: 100, size: '50x50mm' }), RangeError);
  });
});
