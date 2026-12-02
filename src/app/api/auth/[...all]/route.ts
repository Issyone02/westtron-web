import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";
import { NextRequest, NextResponse } from "next/server";

// Wrap the handler to catch errors
const handler = toNextJsHandler(auth);

export const GET = async (req: NextRequest) => {
  try {
    return await handler.GET(req);
  } catch (error) {
    console.error("Auth GET Error:", error);
    return NextResponse.json({ error: "Auth service unavailable" }, { status: 500 });
  }
};

export const POST = async (req: NextRequest) => {
  try {
    return await handler.POST(req);
  } catch (error) {
    console.error("Auth POST Error:", error);
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  }
};