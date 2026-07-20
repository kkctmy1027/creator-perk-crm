import { PrismaClient, SupportRank } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const benefits = await Promise.all([
    prisma.benefit.upsert({
      where: { id: "benefit-1k" },
      update: {},
      create: {
        id: "benefit-1k",
        rank: SupportRank.ONE_K,
        name: "1k Thanks Icon",
        description: "月替わりテーマの枠内アイコン",
        monthTheme: "雨と紫陽花"
      }
    }),
    prisma.benefit.upsert({
      where: { id: "benefit-5k" },
      update: {},
      create: {
        id: "benefit-5k",
        rank: SupportRank.FIVE_K,
        name: "5k Special Icon",
        description: "推しカラーと短いお礼文を入れた特別アイコン",
        monthTheme: "雨と紫陽花"
      }
    }),
    prisma.benefit.upsert({
      where: { id: "benefit-10k" },
      update: {},
      create: {
        id: "benefit-10k",
        rank: SupportRank.TEN_K,
        name: "10k Premium Icon",
        description: "専用モチーフと個別メッセージ入りの記念アイコン",
        monthTheme: "雨と紫陽花"
      }
    })
  ]);

  const fan = await prisma.fan.upsert({
    where: { id: "fan-001" },
    update: {},
    create: {
      id: "fan-001",
      nickname: "月城さん",
      displayName: "月城さん",
      internalMemo: "10k対象。個別メッセージ確認済み。"
    }
  });

  await prisma.supportRecord.upsert({
    where: { fanId_targetMonth: { fanId: fan.id, targetMonth: "2026-06" } },
    update: {},
    create: {
      fanId: fan.id,
      targetMonth: "2026-06",
      rank: SupportRank.TEN_K,
      continuousMonths: 3,
      pointBand: "10k"
    }
  });

  await prisma.benefitAssignment.create({
    data: {
      fanId: fan.id,
      benefitId: benefits[2].id,
      targetMonth: "2026-06"
    }
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });

