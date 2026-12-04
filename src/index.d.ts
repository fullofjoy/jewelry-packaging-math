export type ClosureType = 'envelope_snap' | 'covered_snap' | 'snap' | 'drawstring';
export type StandardPouchSizeCode = '70x70mm' | '80x80mm' | '100x100mm' | '90x120mm';
export type JewelryMetal = '925_silver' | 'gold_vermeil' | '18k_gold' | 'pearls';
export type PackagingFabric =
  | 'microfiber_320gsm'
  | 'velvet_400gsm'
  | 'standard_felt'
  | 'unbleached_cotton'
  | 'poly_zip_bag';
export type PouchStyle =
  | 'microfiber_snap'
  | 'velvet_drawstring'
  | 'folding_4pocket'
  | 'anti_tarnish_insert';

export interface ClearanceInput {
  widthMm: number;
  heightMm: number;
  depthMm?: number;
  closure?: ClosureType;
  mode?: 'item' | 'pouch';
}

export interface ClearanceResult {
  closure: 'envelope_snap' | 'drawstring';
  closureLabel: string;
  heightDeductionMm: number;
  widthDeductionMm: number;
  depthAllowanceMm: number;
  usableWidthMm: number | null;
  usableHeightMm: number | null;
  requiredExteriorWidthMm: number;
  requiredExteriorHeightMm: number;
  recommendedSize: StandardPouchSizeCode | 'custom_oversize';
  recommendedLabel: string;
  tareWeightG: number | null;
  rotatedFit: boolean;
  standardMatrix: Array<{
    code: StandardPouchSizeCode;
    usableWidthMm: number;
    usableHeightMm: number;
    fits: boolean;
  }>;
}

export interface TarnishRiskInput {
  metal: JewelryMetal;
  fabric: PackagingFabric;
  exposedMetalSnap?: boolean;
}

export interface TarnishRiskResult {
  metal: JewelryMetal;
  metalLabel: string;
  fabric: PackagingFabric;
  fabricLabel: string;
  astmB809Compliant: boolean;
  phNeutral: boolean;
  phRange: string;
  score: number;
  riskLevel: 'low' | 'moderate' | 'high';
  risks: string[];
  recommendedFabric: string;
  recommendations: string[];
}

export interface LandedEconomicsInput {
  qty: number;
  style?: PouchStyle;
  size?: StandardPouchSizeCode;
  includeCloth?: boolean;
}

export interface LandedEconomicsResult {
  qty: number;
  style: PouchStyle;
  styleLabel: string;
  size: string;
  includeCloth: boolean;
  moldFeeUsd: number;
  ddpIncluded: boolean;
  baseUnitUsd: number;
  styleModifierUsd: number;
  sizeModifierUsd: number;
  clothModifierUsd: number;
  unitPriceDdpUsd: number;
  totalOrderDdpUsd: number;
  comparisonVsRigidBox18mm: {
    pouchTareWeightG: number;
    rigidBoxWeightG: number;
    weightSavedPerShipmentG: number;
    postageSavingsPerUnitUsd: number;
    packagingSavingsPerUnitUsd: number;
    netSavingsPerShipmentUsd: number;
    totalBatchSavingsUsd: number;
  };
}

export declare const CLOSURE_SPECS: Readonly<Record<string, unknown>>;
export declare const STANDARD_POUCH_SIZES: ReadonlyArray<Record<string, unknown>>;
export declare const FABRIC_PROFILES: Readonly<Record<PackagingFabric, unknown>>;
export declare const METAL_PROFILES: Readonly<Record<JewelryMetal, unknown>>;

export declare function calculateUsablePouchClearance(input: ClearanceInput): ClearanceResult;
export declare function evaluateTarnishRisk(input: TarnishRiskInput): TarnishRiskResult;
export declare function estimateLandedPouchUnitEconomics(input: LandedEconomicsInput): LandedEconomicsResult;
