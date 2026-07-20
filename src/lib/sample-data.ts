import type {
  AssignmentView,
  Benefit,
  Fan,
  MessageDraft,
  NoteLink,
  Song,
  StreamSchedule,
  SupportRecord
} from "./types";

export const targetMonth = "2026-06";

export const fans: Fan[] = [
  {
    id: "fan-001",
    nickname: "月城さん",
    displayName: "月城さん",
    internalMemo: "10k対象。個別メッセージ確認済み。",
    status: "active",
    joinedMonth: "2026-04"
  },
  {
    id: "fan-002",
    nickname: "杏さん",
    displayName: "杏さん",
    internalMemo: "5k対象。推しカラーは青系。",
    status: "active",
    joinedMonth: "2026-05"
  },
  {
    id: "fan-003",
    nickname: "奏さん",
    displayName: "奏さん",
    internalMemo: "1k対象。初回特典。",
    status: "active",
    joinedMonth: "2026-06"
  },
  {
    id: "fan-004",
    nickname: "凛さん",
    displayName: "凛さん",
    internalMemo: "noteリンク未登録。確認漏れ注意。",
    status: "active",
    joinedMonth: "2026-03"
  }
];

export const benefits: Benefit[] = [
  {
    id: "benefit-1k",
    rank: "1k",
    name: "1k Thanks Icon",
    description: "月替わりテーマと名前入りの枠内アイコン",
    monthTheme: "雨と紫陽花"
  },
  {
    id: "benefit-5k",
    rank: "5k",
    name: "5k Special Icon",
    description: "推しカラー、背景差分、短いお礼文を入れた特別アイコン",
    monthTheme: "雨と紫陽花"
  },
  {
    id: "benefit-10k",
    rank: "10k",
    name: "10k Premium Icon",
    description: "専用モチーフと個別メッセージ入りの記念アイコン",
    monthTheme: "雨と紫陽花"
  }
];

export const supportRecords: SupportRecord[] = [
  {
    id: "support-001",
    fanId: "fan-001",
    targetMonth,
    rank: "10k",
    continuousMonths: 3,
    pointBand: "10k"
  },
  {
    id: "support-002",
    fanId: "fan-002",
    targetMonth,
    rank: "5k",
    continuousMonths: 2,
    pointBand: "5k"
  },
  {
    id: "support-003",
    fanId: "fan-003",
    targetMonth,
    rank: "1k",
    continuousMonths: 1,
    pointBand: "1k"
  },
  {
    id: "support-004",
    fanId: "fan-004",
    targetMonth,
    rank: "10k",
    continuousMonths: 4,
    pointBand: "10k"
  }
];

export const noteLinks: NoteLink[] = [
  {
    id: "note-home",
    title: "特典ホーム",
    url: "https://note.com/example/n/home",
    isPublic: true
  },
  {
    id: "note-001",
    title: "月城さん 10k Premium",
    url: "https://note.com/example/n/premium001",
    isPublic: false
  },
  {
    id: "note-002",
    title: "杏さん 5k Special",
    url: "https://note.com/example/n/special002",
    isPublic: false
  }
];

export const messageDrafts: MessageDraft[] = [
  {
    id: "message-001",
    fanId: "fan-001",
    targetMonth,
    title: "10k Premium Iconのお礼",
    body: "いつも歌を聴きに来てくれて本当にありがとう。10kまで応援してくれた気持ちが、歌い続ける力になっています。無理なく、これからも一緒に楽しんでもらえたらうれしいです。",
    isApproved: true
  },
  {
    id: "message-002",
    fanId: "fan-004",
    targetMonth,
    title: "10k Premium Iconのお礼",
    body: "今月も応援してくれてありがとう。専用アイコンに、いつもの感謝を込めています。",
    isApproved: false
  }
];

export const assignments: AssignmentView[] = [
  {
    id: "assignment-001",
    fanId: "fan-001",
    benefitId: "benefit-10k",
    targetMonth,
    productionStatus: "completed",
    deliveryStatus: "delivered",
    noteLinkId: "note-001",
    dueDate: "2026-06-25",
    fan: fans[0],
    supportRecord: supportRecords[0],
    benefit: benefits[2],
    noteLink: noteLinks[1],
    messageDraft: messageDrafts[0]
  },
  {
    id: "assignment-002",
    fanId: "fan-002",
    benefitId: "benefit-5k",
    targetMonth,
    productionStatus: "ready_for_note",
    deliveryStatus: "note_drafted",
    noteLinkId: "note-002",
    dueDate: "2026-06-25",
    fan: fans[1],
    supportRecord: supportRecords[1],
    benefit: benefits[1],
    noteLink: noteLinks[2]
  },
  {
    id: "assignment-003",
    fanId: "fan-003",
    benefitId: "benefit-1k",
    targetMonth,
    productionStatus: "in_progress",
    deliveryStatus: "not_delivered",
    dueDate: "2026-06-25",
    fan: fans[2],
    supportRecord: supportRecords[2],
    benefit: benefits[0]
  },
  {
    id: "assignment-004",
    fanId: "fan-004",
    benefitId: "benefit-10k",
    targetMonth,
    productionStatus: "completed",
    deliveryStatus: "not_delivered",
    dueDate: "2026-06-25",
    fan: fans[3],
    supportRecord: supportRecords[3],
    benefit: benefits[2],
    messageDraft: messageDrafts[1]
  }
];

export const songs: Song[] = [
  {
    id: "song-001",
    title: "夜に聴きたいバラード",
    artist: "セットリスト候補",
    mood: ["しっとり", "夜", "初見向け"],
    isPublic: true
  },
  {
    id: "song-002",
    title: "元気を出したい曲",
    artist: "セットリスト候補",
    mood: ["明るい", "コメント歓迎"],
    isPublic: true
  },
  {
    id: "song-003",
    title: "締めのありがとう曲",
    artist: "セットリスト候補",
    mood: ["感謝", "余韻"],
    isPublic: true
  }
];

export const schedules: StreamSchedule[] = [
  {
    id: "schedule-001",
    title: "歌枠",
    startsAt: "2026-06-22T21:00:00+09:00",
    status: "planned",
    note: "リクエスト歓迎"
  },
  {
    id: "schedule-002",
    title: "メンバーシップ ASMR",
    startsAt: "2026-06-29T22:00:00+09:00",
    status: "planned",
    note: "日程調整中"
  }
];

export const publicNoteHomeUrl = noteLinks.find((link) => link.isPublic)?.url ?? "#";

