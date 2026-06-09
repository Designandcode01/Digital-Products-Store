import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import path from "path";
import fs from "fs";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ productId: string }> }
) {
  const { userId } = await auth();

  if (!userId) {
    return new NextResponse("Unauthorized", {
      status: 401,
    });
  }

  const { productId } = await params;

  // verify purchase exists

  const filePath = path.join(
    process.cwd(),
    "private-files",
    "social-media-kit.zip"
  );

  const file = fs.readFileSync(filePath);

  return new NextResponse(file, {
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition":
        'attachment; filename="social-media-kit.zip"',
    },
  });
}


