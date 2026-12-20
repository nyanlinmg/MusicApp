import { prisma } from "@/lib/prisma";
import { faker } from "@faker-js/faker";
import bcrypt from "bcryptjs";

faker.seed(2026);
//seeder ကို ထပ်ခါထပ်ခါ run ရင်တောင် user တွေ မပြောင်း

const sampleUsers = [
    {
        name: "Alice",
        email: "alice@example.com",
        username: "alicekitty",
    },
    ...Array.from({ length: 5 }, (_, index) => {
        const firstName = faker.person.firstName();
        const lastName = faker.person.lastName();

        return {
            name: `${firstName} ${lastName}`,
            username: `${firstName}${lastName}${index + 1}`.toLowerCase(),
            email: `listener${index + 1}@example.com`,
        };
    }),
];

export async function Seeder() {
    console.log("User seeding started");
    const password = await bcrypt.hash("password", 10);

    for (const user of sampleUsers) {
        await prisma.user.upsert({
            where: { email: user.email },
            update: {
                ...user, /// (...) Spread operator
                password,
            },
            create: {
                ...user,
                password,
            },
        });
    }

    console.log("User seeding finished");
}

Seeder()
    .catch((error: unknown) => {
        console.error("User seeding failed:", error);
        process.exitCode = 1;
    })
    .finally(() => prisma.$disconnect());
