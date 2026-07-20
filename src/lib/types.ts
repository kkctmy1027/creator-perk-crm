export type SupportRank = "1k" | "5k" | "10k";

export type FanStatus = "active" | "paused" | "archived";

export type ProductionStatus =
  | "not_started"
  | "in_progress"
  | "ready_for_note"
  | "completed";

export type DeliveryStatus = "not_delivered" | "note_drafted" | "delivered";

export type Fan = {
  id: string;
  nickname: string;
  displayName: string;
  internalMemo: string;
  status: FanStatus;
  joinedMonth: string;
};

export type SupportRecord = {
  id: string;
  fanId: string;
  targetMonth: string;
  rank: SupportRank;
  continuousMonths: number;
  pointBand: string;
};

export type Benefit = {
  id: string;
  rank: SupportRank;
  name: string;
  description: string;
  monthTheme: string;
};

export type NoteLink = {
  id: string;
  title: string;
  url: string;
  isPublic: boolean;
};

export type MessageDraft = {
  id: string;
  fanId: string;
  targetMonth: string;
  title: string;
  body: string;
  isApproved: boolean;
};

export type BenefitAssignment = {
  id: string;
  fanId: string;
  benefitId: string;
  targetMonth: string;
  productionStatus: ProductionStatus;
  deliveryStatus: DeliveryStatus;
  noteLinkId?: string;
  dueDate: string;
};

export type Song = {
  id: string;
  title: string;
  artist: string;
  mood: string[];
  isPublic: boolean;
};

export type StreamSchedule = {
  id: string;
  title: string;
  startsAt: string;
  status: "planned" | "confirmed" | "done";
  note: string;
};

export type AssignmentView = BenefitAssignment & {
  fan: Fan;
  supportRecord: SupportRecord;
  benefit: Benefit;
  noteLink?: NoteLink;
  messageDraft?: MessageDraft;
};

