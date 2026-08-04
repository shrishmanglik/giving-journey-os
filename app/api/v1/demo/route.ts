import { NextResponse } from "next/server";
import { runControlSuite } from "@/src/domain/evaluator";

export async function GET() {
  return NextResponse.json({ schemaVersion: "v1", synthetic: true, ...runControlSuite() });
}
