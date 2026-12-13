"use server";

import { redirect } from "next/navigation";
import { checkUser } from "@/lib/checkUser";
import { db } from "@/lib/prisma";

export async function getWorkspaceUser() {
  const user = await checkUser();
  if (!user) {
    redirect("/sign-in");
  }
  return user;
}

export async function getWorkspaceById(id: string, userId: string) {
  return db.workspace.findFirst({
    where: {
      id,
      userId,
    },
  });
}
