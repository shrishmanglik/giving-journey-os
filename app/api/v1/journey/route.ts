import { NextResponse } from "next/server";
import { runSyntheticNotificationJourney } from "@/src/domain/journey";

export async function GET() {
  return NextResponse.json(runSyntheticNotificationJourney());
}
