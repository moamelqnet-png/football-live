"use client";

import { useEffect, useState } from "react";
import MatchCard from "@/components/MatchCard";
import LiveTicker from "@/components/LiveTicker";

export default function Home() {
  const [fixtures, setFixtures] = useState<any[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showLiveOnly, setShowLiveOnly] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const url = showLiveOnly ? "/api/matches?live=1" : "/api/matches";
        const res = await fetch(url);
        const data = await res.json();
        if (cancelled) return;
        if (data.error) {
          setError(data.error);
        } else {
          setFixtures(data.fixtures);
          setError(null);
        }
      } catch {
        if (!cancelled) setError("تعذر جلب المباريات");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    const interval = setInterval(load, 30000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [showLiveOnly]);

  return (
    <main dir="rtl" className="min-h-screen bg-pitch-night text-pearl">
      <header className="border-b border-pitch-line/30 px-6 py-5">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <h1 className="font-display text-2xl tracking-tight">
            ملعب<span className="text-floodlight">لايف</span>
          </h1>
          <button
            onClick={() => setShowLiveOnly((v) => !v)}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${
              showLiveOnly
                ? "border-floodlight bg-floodlight/10 text-floodlight"
                : "border-pitch-line/40 text-pitch-line hover:border-pitch-line"
            }`}
          >
            {showLiveOnly ? "كل المباريات" : "المباشر فقط"}
          </button>
        </div>
      </header>

      <div className="mx-auto grid max-w-5xl gap-6 px-6 py-8 md:grid-cols-[1fr_1.2fr]">
        <section>
          <h2 className="mb-3 text-sm text-pitch-line">مباريات اليوم</h2>
          {loading && <p className="text-sm text-pitch-line">جارِ التحميل...</p>}
          {error && <p className="text-sm text-red-400">{error}</p>}
          <div className="space-y-2">
            {fixtures.map((f) => (
              <MatchCard key={f.fixture.id} fixture={f} onSelect={setSelectedId} />
            ))}
            {!loading && !error && fixtures.length === 0 && (
              <p className="text-sm text-pitch-line">لا توجد مباريات مطابقة الآن.</p>
            )}
          </div>
        </section>

        <section className="rounded-lg border border-pitch-line/30 bg-pitch-deep/40 p-4">
          <h2 className="mb-3 text-sm text-pitch-line">النقل النصي المباشر</h2>
          {selectedId ? (
            <LiveTicker fixtureId={selectedId} />
          ) : (
            <p className="text-sm text-pitch-line">اختر مباراة من القائمة لعرض أحداثها لحظة بلحظة.</p>
          )}
        </section>
      </div>

      <footer className="mx-auto max-w-5xl px-6 pb-8 text-xs leading-relaxed text-pitch-line/70">
        روابط البث أعلاه توصلك لمنصات الناقلين الرسميين المرخّصين فقط (اشتراك أو
        مجاني حسب المنصة). لا يوجد على هذا الموقع أي رابط بث فيديو مباشر مستضاف
        أو منسوخ من طرف ثالث.
      </footer>
    </main>
  );
}
