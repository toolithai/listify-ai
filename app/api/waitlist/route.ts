import { NextRequest, NextResponse } from "next/server";

// Simple in-memory waitlist (replace with DB in production)
const waitlist: Set<string> = new Set();

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();
    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }
    waitlist.add(email.toLowerCase().trim());
    return NextResponse.json({ success: true, position: waitlist.size });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ count: waitlist.size });
}
