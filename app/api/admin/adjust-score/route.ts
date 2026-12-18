import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { scoreAdjustments } from "@/lib/db/schema";

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session?.isAdmin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { teamId, points, reason } = await req.json();

  if (!teamId || points === undefined || !reason) {
    return NextResponse.json(
      { error: "teamId, points, and reason are required" },
      { status: 400 }
    );
  }

  await db.insert(scoreAdjustments).values({
    teamId: Number(teamId),
    points: Number(points),
    reason: String(reason).slice(0, 500),
  });

  return NextResponse.json({ success: true });
}
