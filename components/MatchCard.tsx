"use client";

import { getBroadcasterFor } from "@/lib/broadcasters";

type Fixture = {
  fixture: {
    id: number;
    status: { short: string; elapsed: number | null };
    date: string;
  };
  league: { id: number; name: string; round: string; type: string; country: string };
  teams: {
    home: { name: string; logo: string };
    away: { name: string; logo: string };
  };
  goals: { home: number | null; away: number | null };
};

const LIVE_STATUSES = ["1H", "2H", "HT", "ET", "P", "LIVE", "BT"];

export default function MatchCard({
  fixture,
  onSelect,
}: {
  fixture: Fixture;
  onSelect: (id: number) => void;
}) {
  const isLive = LIVE_STATUSES.includes(fixture.fixture.status.short);
  const isFinished = fixture.fixture.status.short === "FT";
  const kickoff = new Date(fixture.fixture.date).toLocaleTimeString("ar-IQ", {
    hour: "2-digit",
    minute: "2-digit",
  });
  const broadcaster = getBroadcasterFor(fixture);

  return (
    <div
      className="w-full rounded-lg border border-pitch-line/40 bg-pitch-deep/60 px-4 py-3 transition hover:border-floodlight/60 hover:bg-pitch-deep"
      dir="rtl"
    >
      <button onClick={() => onSelect(fixture.fixture.id)} className="w-full text-right">
        <div className="flex items-center justify-between text-[11px] uppercase tracking-widest text-pitch-line">
          <span>{fixture.league.round}</span>
          {isLive ? (
            <span className="flex items-center gap-1.5 text-floodlight">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-floodlight" />
              مباشر · {fixture.fixture.status.elapsed}&apos;
            </span>
          ) : isFinished ? (
            <span className="text-pitch-line/70">انتهت</span>
          ) : (
            <span>{kickoff}</span>
          )}
        </div>

        <div className="mt-2 flex items-center justify-between font-display text-base text-pearl">
          <span className="truncate">{fixture.teams.home.name}</span>
          <span className="mx-3 shrink-0 font-mono text-lg text-floodlight">
            {fixture.goals.home ?? "-"} : {fixture.goals.away ?? "-"}
          </span>
          <span className="truncate text-left">{fixture.teams.away.name}</span>
        </div>
      </button>

      {broadcaster && (
        <a
          href={broadcaster.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="mt-2 flex items-center justify-between rounded border border-pitch-line/30 bg-pitch-night/60 px-3 py-1.5 text-xs text-pitch-line hover:border-floodlight/50 hover:text-floodlight"
        >
          <span>
            {broadcaster.free ? "🟢 بث مجاني ورسمي" : "🔒 بث رسمي (اشتراك)"} عبر{" "}
            {broadcaster.name}
          </span>
          <span>فتح ↗</span>
        </a>
      )}
    </div>
  );
}
