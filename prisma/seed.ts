import dotenv from 'dotenv';
import { PrismaClient } from 'generated/prisma/client';
import { faker } from "@faker-js/faker";
dotenv.config();

// Seeding code goes here
const prisma = new PrismaClient();

async function main() {
  await prisma.$transaction(async (tx) => {
    const members = await tx.members.findMany();

    for (let i = 0; i < 20; i++) {
      const member = faker.helpers.arrayElement(members);
      
      await tx.payments.create({
        data: {
          member_id: member.id,
          amount: faker.number.int({min: 2000, max:20000}),
          paid_at: faker.date.anytime(),
        }
      })
    }
  })
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
