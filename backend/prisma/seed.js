const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  for (let i = 1; i <= 200; i++) {
    await prisma.incident.create({
      data: {
        title: `Incident ${i}`,
        service: "Payments",
        severity: `SEV${(i % 4) + 1}`,
        status: "OPEN"
      }
    });
  }
}
main();
