"use client";

import { useEffect, useState } from "react";

type MatchEvent = {
  time: { elapsed: number; extra: number | null };
  team: { name: string };
  player: { name: string };
  assist: { name: string | null };
  type: string; // Goal, Card, subst, Var
  detail: string;
  comments: string | null;
};

function eventLabel(e: MatchEvent) {
  switch (e.type) {
    case "Goal":
      return `⚽ هدف! ${e.player.name} (${e.team.name})`;
    case "Card":
      return e.detail.includes("Yellow")
        ? `🟨 بطاقة صفراء لـ ${e.player.name}`
        : `🟥 بطاقة حمراء لـ ${e.player.name}`;
    case "subst":
      return `🔄 تبديل: دخول ${e.player.name}`;
    case "Var":
      return `📺 مراجعة الفيديو (VAR): ${e.detail}`;
    default:
      return `${e.type} - ${e.player.name}`;
  }
}

export default function LiveTicker({ fixtureId }: { fixtureId: number }) {
  const [events, setEvents] = useState<MatchEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch(`/api/match/${fixtureId}/events`);
        const data = await res.json();
        if (cancelled) return;
        if (data.error) {
          setError(data.error);
        } else {
          setEvents(data.events);
          setError(null);
        }
      } catch {
        if (!cancelled) setError("تعذر جلب أحداث المباراة");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    const interval = setInterval(load, 15000); // تحديث كل 15 ثانية
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [fixtureId]);

  if (loading) {
    return <p className="text-sm text-pitch-line">جارِ تحميل أحداث المباراة...</p>;
  }

  if (error) {
    return <p className="text-sm text-red-400">{error}</p>;
  }

  if (events.length === 0) {
    return <p className="text-sm text-pitch-line">لا توجد أحداث بعد.</p>;
  }

  return (
    <ol dir="rtl" className="space-y-3">
      {[...events].reverse().map((e, i) => (
        <li key={i} className="flex gap-3 border-r-2 border-floodlight/50 pr-3">
          <span className="shrink-0 font-mono text-sm text-floodlight">
            {e.time.elapsed}
            {e.time.extra ? `+${e.time.extra}` : ""}&apos;
          </span>
          <span className="text-sm text-pearl">{eventLabel(e)}</span>
        </li>
      ))}
    </ol>
  );
}
