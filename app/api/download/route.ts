// app/api/download/route.ts - handles auth here
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  
  // Verify purchase, then generate signed URL or stream file
  return NextResponse.json({ downloadUrl: "/downloads/social-media-kit.zip?token=..." });
}