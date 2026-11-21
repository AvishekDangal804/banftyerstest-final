import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);

  if (!body || typeof body.name !== "string" || typeof body.email !== "string" || typeof body.message !== "string") {
    return NextResponse.json({ error: "Invalid submission" }, { status: 400 });
  }

  if (!body.name.trim() || !body.email.trim() || !body.message.trim()) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  // Email delivery is not yet wired up — requires a transactional email
  // provider and real BANFF contact routing before launch.
  console.log("Contact enquiry received:", {
    name: body.name,
    email: body.email,
    phone: body.phone ?? null,
    message: body.message,
  });

  return NextResponse.json({ ok: true });
}
