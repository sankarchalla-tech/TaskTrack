import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db"; // adjust path to your helper

export async function GET() {
  try {
    await connectDB();
    return NextResponse.json({ ok: true, db: "connected" });
  } catch (err) {
    console.error("Healthcheck DB error:", err);
    const message =
      process.env.NODE_ENV === "development" && err instanceof Error
        ? err.message
        : "Database connection failed";

    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}