import { db } from "./db";
import { settings } from "./db/schema";
import { eq } from "drizzle-orm";

export async function getSetting(key: string, fallback = ""): Promise<string> {
  const [row] = await db
    .select()
    .from(settings)
    .where(eq(settings.key, key))
    .limit(1);
  return row?.value ?? fallback;
}

export async function setSetting(key: string, value: string): Promise<void> {
  const existing = await getSetting(key, "__MISSING__");
  if (existing === "__MISSING__") {
    await db.insert(settings).values({ key, value });
  } else {
    await db
      .update(settings)
      .set({ value, updatedAt: new Date() })
      .where(eq(settings.key, key));
  }
}

export async function getAllSettings(): Promise<Record<string, string>> {
  const rows = await db.select().from(settings);
  const result: Record<string, string> = {};
  for (const r of rows) {
    result[r.key] = r.value;
  }
  return result;
}

export const SETTING_KEYS = {
  TARGET_IP: "target_ip",
  SCOREBOARD_FROZEN: "scoreboard_frozen",
  CHALLENGES_VISIBLE: "challenges_visible",
  EVENT_START: "event_start",
  ANNOUNCEMENT: "announcement",
} as const;
