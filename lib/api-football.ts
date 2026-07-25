// طبقة الاتصال بـ API-Football (via RapidAPI)
// التوثيق الرسمي: https://www.api-football.com/documentation-v3

const BASE_URL = "https://v3.football.api-sports.io";

function getHeaders() {
  const key = process.env.API_FOOTBALL_KEY;
  if (!key) {
    throw new Error(
      "API_FOOTBALL_KEY غير موجود. أضفه في ملف .env.local (راجع README.md)."
    );
  }
  return {
    "x-apisports-key": key,
  };
}

async function apiFetch(path: string, revalidateSeconds = 15) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: getHeaders(),
    // Next.js caching: قصير جداً لأن البيانات حية
    next: { revalidate: revalidateSeconds },
  });

  if (!res.ok) {
    throw new Error(`API-Football error ${res.status}: ${await res.text()}`);
  }

  const json = await res.json();
  return json.response;
}

// قائمة الدوريات المتابَعة. الأرقام هنا هي league_id في API-Football.
// تحقق دائماً من الأرقام الصحيحة عبر: GET /leagues?name=... باستخدام مفتاحك،
// لأن الأرقام قد تتغير أو تختلف حسب الموسم المفعّل في باقتك.
// شغّل: npm run find-league -- "اسم الدوري" لإيجاد الرقم الصحيح تلقائياً.
export const TRACKED_LEAGUES: { id: number; name: string; nameAr: string }[] = [
  { id: 39, name: "Premier League", nameAr: "الدوري الإنجليزي الممتاز" },
  { id: 140, name: "La Liga", nameAr: "الدوري الإسباني" },
  { id: 135, name: "Serie A", nameAr: "الدوري الإيطالي" },
  { id: 78, name: "Bundesliga", nameAr: "الدوري الألماني" },
  { id: 61, name: "Ligue 1", nameAr: "الدوري الفرنسي" },
  { id: 2, name: "UEFA Champions League", nameAr: "دوري أبطال أوروبا" },
  { id: 3, name: "UEFA Europa League", nameAr: "الدوري الأوروبي" },
  // الدوريات العربية: تحقق من الأرقام عبر أداة find-league قبل الاعتماد عليها،
  // فتغطية API-Football للدوريات العربية تختلف حسب الباقة المشترك بها.
  { id: 233, name: "Egyptian Premier League", nameAr: "الدوري المصري الممتاز" },
  { id: 307, name: "Saudi Pro League", nameAr: "دوري روشن السعودي" },

  // مباريات المنتخبات الدولية. الأرقام أدناه شائعة في توثيق API-Football لكن
  // تأكد منها عبر: npm run find-league -- "World Cup" قبل الاعتماد عليها.
  { id: 1, name: "FIFA World Cup", nameAr: "كأس العالم" },
  { id: 4, name: "UEFA Euro / Qualifiers", nameAr: "بطولة أوروبا وتصفياتها" },
  { id: 5, name: "UEFA Nations League", nameAr: "دوري الأمم الأوروبية" },
  { id: 32, name: "World Cup Qualifiers (Europe)", nameAr: "تصفيات كأس العالم - أوروبا" },
  { id: 10, name: "International Friendlies", nameAr: "مباريات دولية ودية" },
];

export async function getFixturesByDate(date: string) {
  // date format: YYYY-MM-DD
  return apiFetch(`/fixtures?date=${date}`, 20);
}

export async function getLiveFixtures(leagueIds?: number[]) {
  const ids = (leagueIds ?? TRACKED_LEAGUES.map((l) => l.id)).join("-");
  return apiFetch(`/fixtures?live=${ids}`, 10);
}

export async function getFixtureEvents(fixtureId: number) {
  return apiFetch(`/fixtures/events?fixture=${fixtureId}`, 10);
}

export async function getFixtureStats(fixtureId: number) {
  return apiFetch(`/fixtures/statistics?fixture=${fixtureId}`, 20);
}

export async function searchLeague(name: string) {
  return apiFetch(`/leagues?name=${encodeURIComponent(name)}`, 3600);
}
