import { NextResponse } from "next/server";
import { z } from "zod";
import { evaluateFixture } from "@/src/domain/evaluator";
import { fixtureSchema } from "@/src/domain/contracts";

export async function POST(request: Request) {
  try {
    const fixture = fixtureSchema.parse(await request.json());
    return NextResponse.json({ schemaVersion: "v1", result: evaluateFixture(fixture) });
  } catch (error) {
    const detail = error instanceof z.ZodError ? error.issues.map((issue) => ({ path: issue.path.join("."), code: issue.code })) : [{ path: "request", code: "INVALID_JSON" }];
    return NextResponse.json({ schemaVersion: "v1", error: { code: "INVALID_FIXTURE", retryable: false, detail } }, { status: 400 });
  }
}
