import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      success: true,
      message: "Newsletter API route ready",
    },
    { status: 202 }
  );
}
