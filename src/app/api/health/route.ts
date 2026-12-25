// Runtime health endpoint reporting service availability and active payment mode without secrets.
import { NextResponse } from "next/server";
import { getPaymentMode } from "@/lib/config";

export const dynamic = "force-dynamic";

export async function GET(): Promise<NextResponse> {
  return NextResponse.json(
    {
      status: "ok",
      timestamp: new Date().toISOString(),
      paymentMode: getPaymentMode(),
    },
    {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    },
  );
}
