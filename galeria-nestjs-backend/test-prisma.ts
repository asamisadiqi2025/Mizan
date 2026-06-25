import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  try {
    console.log('DB connected...');

    // تست ساده (اگر مدل داری تغییر بده)
    const result = await prisma.$queryRaw`SELECT NOW()`;
    console.log(result);
  } catch (err) {
    console.error('Error:', err);
  } finally {
    await prisma.$disconnect();
  }
}

main();