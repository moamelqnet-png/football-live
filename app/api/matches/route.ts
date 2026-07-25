import { NextRequest, NextResponse } from "next/server";
import { getFixturesByDate, getLiveFixtures, TRACKED_LEAGUES } from "@/lib/api-football";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const date = searchParams.get("date"); // YYYY-MM-DD
  const live = searchParams.get("live");

  const trackedIds = new Set(TRACKED_LEAGUES.map((l) => l.id));

  try {
    if (live === "1") {
      const data = await getLiveFixtures();
      const filtered = data.filter((f: any) => trackedIds.has(f.league.id));
      return NextResponse.json({ fixtures: filtered });
    }

    const targetDate = date ?? new Date().toISOString().slice(0, 10);
    const data = await getFixturesByDate(targetDate);
    const filtered = data.filter((f: any) => trackedIds.has(f.league.id));
    return NextResponse.json({ fixtures: filtered });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
