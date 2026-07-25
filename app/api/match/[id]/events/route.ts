import { NextRequest, NextResponse } from "next/server";
import { getFixtureEvents } from "@/lib/api-football";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const fixtureId = Number(id);

  if (!fixtureId) {
    return NextResponse.json({ error: "معرف مباراة غير صالح" }, { status: 400 });
  }

  try {
    const events = await getFixtureEvents(fixtureId);
    return NextResponse.json({ events });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
