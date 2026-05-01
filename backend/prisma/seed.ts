import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Removing mock data...');

  // Delete all seed destinations
  const deletedDestinations = await prisma.destination.deleteMany({
    where: {
      id: {
        startsWith: 'seed-',
      },
    },
  });

  console.log(`Deleted ${deletedDestinations.count} mock destinations.`);
  console.log('Cleanup finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
