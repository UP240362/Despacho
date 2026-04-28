"use server";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function markMessageRead(id: string) {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");

  await db.contactMessage.update({
    where: { id },
    data: { read: true },
  });
}
