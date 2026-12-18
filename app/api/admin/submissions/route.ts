import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { submissions, teams, challenges } from "@/lib/db/schema";
import { desc, eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getSession();
  if (!session?.isAdmin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const rows = await db
    .select({
      id: submissions.id,
      teamId: submissions.teamId,
      challengeId: submissions.challengeId,
      submittedFlag: submissions.submittedFlag,
      isCorrect: submissions.isCorrect,
      submittedAt: submissions.submittedAt,
      teamName: teams.teamName,
      challengeTitle: challenges.title,
    })
    .from(submissions)
    .leftJoin(teams, eq(submissions.teamId, teams.id))
    .leftJoin(challenges, eq(submissions.challengeId, challenges.id))
    .orderBy(desc(submissions.submittedAt))
    .limit(100);

  return NextResponse.json({
    submissions: rows.map((r) => ({
      id: r.id,
      teamName: r.teamName || "?",
      challengeTitle: r.challengeTitle || "?",
      submittedFlag: r.submittedFlag,
      isCorrect: r.isCorrect,
      submittedAt: r.submittedAt.toISOString(),
    })),
  });
}
