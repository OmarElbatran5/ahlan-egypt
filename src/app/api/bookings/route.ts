import { NextResponse } from "next/server";
import { createBookingInFirestore } from "../../../lib/bookingsFirestore";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const id = await createBookingInFirestore(body);
    return NextResponse.json({ ok: true, id }, { status: 201 });
  } catch (err) {
    console.error("POST /api/bookings error:", err);
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to save booking.",
      },
      { status: 500 }
    );
  }
}