import { NextRequest, NextResponse } from "next/server";
import { loginTeam } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const teamName = String(body.teamName || "").trim();
    const password = String(body.password || "");

    if (!teamName || !password) {
      return NextResponse.json(
        { error: "Team name and password are required" },
        { status: 400 }
      );
    }

    const result = await loginTeam(teamName, password);

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 401 });
    }

    return NextResponse.json({
      success: true,
      teamName: result.session.teamName,
      isAdmin: result.session.isAdmin,
    });
  } catch (e) {
    console.error("Login error:", e);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
