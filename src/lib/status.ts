import type { DeliveryStatus, ProductionStatus, SupportRank } from "./types";

export const rankLabels: Record<SupportRank, string> = {
  "1k": "1k Thanks",
  "5k": "5k Special",
  "10k": "10k Premium"
};

export const productionLabels: Record<ProductionStatus, string> = {
  not_started: "未作成",
  in_progress: "作成中",
  ready_for_note: "note準備済み",
  completed: "制作完了"
};

export const deliveryLabels: Record<DeliveryStatus, string> = {
  not_delivered: "未配布",
  note_drafted: "note下書き済み",
  delivered: "配布済み"
};

export function isActionRequired(
  productionStatus: ProductionStatus,
  deliveryStatus: DeliveryStatus,
  noteLinkUrl?: string
) {
  return (
    productionStatus !== "completed" ||
    deliveryStatus !== "delivered" ||
    !noteLinkUrl
  );
}

export function rankTone(rank: SupportRank) {
  if (rank === "10k") return "border-plum bg-plum/10 text-plum";
  if (rank === "5k") return "border-gold bg-gold/10 text-gold";
  return "border-teal bg-teal/10 text-teal";
}

