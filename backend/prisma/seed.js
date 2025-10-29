const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const data = [
  {
    name: 'Sunny Apartment',
    type: 'Apartment',
    price: 75000,
    location: 'Bangalore',
    description: 'A bright 2BHK near the park.',
    imageUrl: 'https://cdn.home-designing.com/wp-content/uploads/2019/01/living-room-dining-room-combo-1.jpg', // safe placeholder
    latitude: 12.9716,
    longitude: 77.5946
  },
  {
    name: 'Cozy Villa',
    type: 'Villa',
    price: 250000,
    location: 'Goa',
    description: 'Beachside villa with pool.',
    imageUrl: 'https://pix10.agoda.net/hotelImages/23167901/0/e02c5f168a0d9452009bc9226d9b0ca5.jpg?ca=18&ce=1&s=414x232', // safe placeholder
    latitude: 15.2993,
    longitude: 74.1240
  },
  {
    name: 'City Studio',
    type: 'Studio',
    price: 45000,
    location: 'Mumbai',
    description: 'Compact studio in city center.',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgmlYBWBviW6c5QcdkrpkQxNwKih9OXOTstw&s', // safe placeholder
    latitude: 19.0760,
    longitude: 72.8777
  }
];


  for (const p of data) {
    await prisma.property.create({ data: p });
  }

  console.log('Seeding finished.');
}

main().catch(e => { console.error(e); process.exit(1); }).finally(async () => await prisma.$disconnect());
