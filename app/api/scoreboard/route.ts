import { NextResponse } from "next/server";
import { getLeaderboard } from "@/lib/scoring";
import { getSetting, SETTING_KEYS } from "@/lib/settings";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const frozen =
      (await getSetting(SETTING_KEYS.SCOREBOARD_FROZEN, "false")) === "true";

    const entries = await getLeaderboard();

    return NextResponse.json({
      entries: entries.map((e) => ({
        ...e,
        lastSolveAt: e.lastSolveAt?.toISOString() ?? null,
      })),
      frozen,
      updatedAt: new Date().toISOString(),
    });
  } catch (e) {
    console.error("Scoreboard error:", e);
    return NextResponse.json(
      { error: "Failed to load scoreboard", entries: [] },
      { status: 500 }
    );
  }
}
