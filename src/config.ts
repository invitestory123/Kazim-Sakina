// ─────────────────────────────────────────────────────────────
//  WEDDING CONFIG — Kazim Hussain Elchi & Bibi Sakina Brazendeh Maqdam
// ─────────────────────────────────────────────────────────────

export const wedding = {
  bride: "Sakina",
  groom: "Kazim",
  brideFull: "Bibi Sakina Brazendeh Maqdam",
  brideDegree: "B.A. (Psychology)",
  groomFull: "Kazim Hussain Elchi",
  groomDegree: "MBA, M.Tech",

  // Sacred Invocations & Guardianship
  bismillah: "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
  bismillahTranslation: "In the name of Allah, the most Beneficent & the most Merciful",
  guardianship: "Under the guardianship of : Imam-e-Zamana (A.T.F.S)",
  salawat: "Ya Fatima (S.A)",
  blessings: "With the blessings of : Late Mr. Haji Mohammed Ali Elchi & Mrs. & Mr. Ali Akber Brazendeh Maqdam",

  // Parents
  groomParents: "Mrs. & Mr. Haji Gulam Hussain Elchi",
  brideParents: "Mrs. & Mr. Ali Abbas Brazendeh Maqdam",

  // Families & Compliments
  compliments: "With best Compliments from : Elchi & Brazendeh Maqdam Families",
  hashtag: "#KazimWedsSakina",
  monogram: "K · S",

  // Reception Date & Time
  dateISO: "2026-12-22T21:00:00+05:30",
  dateLabel: "Tuesday, 22nd December 2026",
  hijriDate: "12th Rajjab-ul-Murajjab 1448 Hijri",
  timeLabel: "Dinner : 9:00 p.m.",

  // Venue
  venue: {
    name: "Metro Convention",
    address: "# 6-3-200/8, Aramghar X Road, Airport Road, Shamshabad, Telangana",
    mapsUrl: "https://maps.app.goo.gl/Xs1Ut2wmBxFnWYMp8?g_st=iw",
    mapsQuery: "Metro Convention, Aramghar X Road, Airport Road, Shamshabad, Telangana",
  },

  // Quranic / Welcome Verse
  verse: {
    arabic: "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
    subheading: "In the name of Allah the most Beneficent & the most Merciful",
    guardianship: "Under the guardianship of : Imam-e-Zamana (A.T.F.S)",
    blessings: "With the blessings of : Late Mr. Haji Mohammed Ali Elchi & Mrs. & Mr. Ali Akber Brazendeh Maqdam",
    yaFatima: "Ya Fatima (S.A)",
    invitation:
      "Solicit your gracious presence on the auspicious occasion of the Wedding Reception of their children",
  },

  // Events schedule
  events: [
    {
      name: "Wedding Reception",
      icon: "heart",
      date: "Tuesday, 22nd December 2026",
      dayLabel: "Tuesday",
      dayNum: "22",
      monthLabel: "December 2026",
      hijri: "12th Rajjab-ul-Murajjab 1448 Hijri",
      time: "Dinner : 9:00 p.m.",
      venue: "Metro Convention, Shamshabad",
      note: "Celebrating the blessed union of Kazim & Sakina with prayers, love and joy.",
    },
  ],

  // Evening program
  program: [
    { name: "Arrival of Guests & Welcome", time: "8:00 PM" },
    { name: "Grand Reception of Bride & Groom", time: "8:45 PM" },
    { name: "Sumptuous Royal Dinner", time: "9:00 PM" },
    { name: "Dua, Blessings & Photo Memories", time: "10:00 PM" },
  ],

  // Background Music Settings
  music: {
    youtubeId: "Pr__QtBWnb8",
    startTime: 45, // 0:45 as requested
    title: "Ali Kay Sath Hai Zehra Ki Shadi",
    artist: "Mir Hasan Mir (13 Rajab Manqabat)",
    youtubeUrl: "https://youtube.com/watch?v=Pr__QtBWnb8&si=sPjTCJ1y4nxcgE9j",
  },

  sections: {
    events: true,
    venue: true,
    countdown: true,
  },
};

export const googleCalendarUrl = () => {
  const start = new Date(wedding.dateISO);
  const end = new Date(start.getTime() + 4 * 60 * 60 * 1000);
  const fmt = (d: Date) =>
    d.toISOString().replace(/[-:]|\.\d{3}/g, "").slice(0, 15) + "Z";
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `Wedding Reception: ${wedding.groomFull} with ${wedding.brideFull}`,
    dates: `${fmt(start)}/${fmt(end)}`,
    details: `Wedding Reception of Kazim Hussain Elchi with Bibi Sakina Brazendeh Maqdam.\nVenue: ${wedding.venue.name}, ${wedding.venue.address}\nDinner: 9:00 PM\n${wedding.venue.mapsUrl}`,
    location: `${wedding.venue.name}, ${wedding.venue.address}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
};

export const downloadICS = () => {
  const start = new Date(wedding.dateISO);
  const end = new Date(start.getTime() + 4 * 60 * 60 * 1000);
  const fmt = (d: Date) =>
    d.toISOString().replace(/[-:.]/g, "").slice(0, 15) + "Z";
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//InviteStory//KazimAndSakinaWedding//EN",
    "BEGIN:VEVENT",
    `UID:${Date.now()}@kazimandsakina`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:Wedding Reception: ${wedding.groomFull} with ${wedding.brideFull}`,
    `DESCRIPTION:Wedding Reception of ${wedding.groomFull} with ${wedding.brideFull}. Venue: ${wedding.venue.name} - ${wedding.venue.address}. Dinner: 9:00 PM`,
    `LOCATION:${wedding.venue.name}\\, ${wedding.venue.address}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `Kazim-and-Sakina-Wedding-Reception.ics`;
  a.click();
  URL.revokeObjectURL(url);
};

export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  wedding.venue.mapsQuery
)}&output=embed`;

export const mapsDirectionsUrl = wedding.venue.mapsUrl;
