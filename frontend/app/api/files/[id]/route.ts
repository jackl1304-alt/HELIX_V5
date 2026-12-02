import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return new NextResponse("Anmeldung erforderlich.", { status: 401 });

  const { id } = await context.params;
  const file = await prisma.projectFile.findUnique({ where: { id } });
  if (!file?.content) return new NextResponse("Datei nicht gefunden.", { status: 404 });

  const name = file.fileName.replace(/["\r\n]/g, "");
  return new NextResponse(new Uint8Array(file.content), {
    headers: {
      "Content-Type": file.mimeType || "application/octet-stream",
      "Content-Disposition": `attachment; filename="${name}"`,
    },
  });
}
