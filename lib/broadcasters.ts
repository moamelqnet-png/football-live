// خريطة الجهات المالكة رسمياً لحقوق البث في منطقة الشرق الأوسط وشمال أفريقيا (MENA).
// كل رابط هنا يوصلك لمنصة الناقل الرسمي (اشتراك/تسجيل دخول)، وليس رابط فيديو
// مباشر لمباراة محددة، لأن هذا الأخير غير موجود كخدمة عامة أو مجانية.
//
// تحقق دوري: عقود البث تتجدد كل 2-3 سنوات. آخر تحقق: يوليو 2026.
// أعد التحقق من beinsports.com/en-mena قبل أي إطلاق تجاري للموقع.

export type Broadcaster = {
  name: string;
  url: string;
  note: string;
  free: boolean;
  verified: boolean; // false = لم يتم التحقق من هذه المعلومة بمصدر رسمي، تحقق بنفسك
};

// المفتاح = league id في API-Football (نفس الأرقام في TRACKED_LEAGUES)
export const LEAGUE_BROADCASTERS: Record<number, Broadcaster> = {
  // الدوري الإنجليزي الممتاز — beIN حصرياً في MENA حتى نهاية موسم 2027/28
  39: {
    name: "beIN SPORTS",
    url: "https://www.beinsports.com/en-mena/football/premier-league",
    note: "بث حصري لكل مباريات الدوري الإنجليزي حتى 2028",
    free: false,
    verified: true,
  },
  // دوري أبطال أوروبا — beIN حصرياً في MENA حتى نهاية موسم 2026/27
  2: {
    name: "beIN SPORTS",
    url: "https://www.beinsports.com/en-mena/football",
    note: "بث حصري لدوري أبطال أوروبا حتى 2027",
    free: false,
    verified: true,
  },
  // الدوري الأوروبي (يوروبا ليغ) — beIN حصرياً في MENA حتى نهاية موسم 2026/27
  3: {
    name: "beIN SPORTS",
    url: "https://www.beinsports.com/en-mena/football",
    note: "بث حصري لليوروبا ليغ حتى 2027",
    free: false,
    verified: true,
  },
};

// خيار مجاني وقانوني حقيقي: FIFA+ تبث مجاناً ودون اشتراك عدداً كبيراً من مباريات
// المنتخبات (تصفيات كأس العالم، البطولات القارية والفئات العمرية) في دول كثيرة.
// التوفر يختلف حسب الدولة والمباراة بالتحديد — تحقق من كل مباراة على المنصة نفسها.
export const FIFA_PLUS = {
  name: "FIFA+",
  url: "https://plus.fifa.com",
  note: "منصة مجانية رسمية من الفيفا، تبث كثيراً من مباريات المنتخبات والتصفيات مباشرة بدون اشتراك (التوفر يختلف حسب الدولة والمباراة)",
  free: true,
  verified: true,
};

// أنواع الدوريات في API-Football التي تُعتبر "دولية" (منتخبات) وليست أندية
const NATIONAL_TEAM_COUNTRY_NAMES = new Set(["World"]);

export function isNationalTeamFixture(fixture: any): boolean {
  return (
    fixture.league?.type === "Cup" &&
    NATIONAL_TEAM_COUNTRY_NAMES.has(fixture.league?.country)
  );
}

export function getBroadcasterFor(fixture: any): Broadcaster | null {
  const leagueBroadcaster = LEAGUE_BROADCASTERS[fixture.league?.id];
  if (leagueBroadcaster) return leagueBroadcaster;
  if (isNationalTeamFixture(fixture)) return FIFA_PLUS;
  return null;
}
