import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash("Admin@2024!", 12);

  const admin = await prisma.user.upsert({
    where: { email: "admin@defensajuridica.mx" },
    update: {},
    create: {
      email: "admin@defensajuridica.mx",
      password,
      name: "Sergio Vidal",
      role: "ADMIN",
    },
  });

  console.log("Admin creado:", admin.email);
  console.log("Contraseña inicial: Admin@2024! — Cámbiela inmediatamente.");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
