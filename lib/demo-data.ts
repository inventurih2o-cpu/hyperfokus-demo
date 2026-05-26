// ─── TypeScript Interfaces ───────────────────────────────────────

export interface Post {
  id: string;
  room: "hyperfokus-talk" | "alltag" | "lounge";
  author: string;
  city: string;
  text: string;
  hoursAgo: number;
  reactions: { fuehlIch: number; verstehe: number; hilfreich: number };
  comments: number;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  organizer: string;
  interested: number;
  type: "online" | "vor-ort" | "hybrid";
}

export interface Profile {
  id: string;
  name: string;
  age: number;
  gender: "w" | "m";
  city: string;
  hyperfokus: string;
  antwortzeit: string;
  kommunikationsstil: string;
  wasSuche: string;
  eisbrecher: string[];
  avatarColor: string;
  hasVibedYou?: boolean;
}

export interface Conversation {
  id: string;
  profileId: string;
  name: string;
  lastMessage: string;
  unread: boolean;
  antworthinweis: string;
  messages: { from: "me" | "them"; text: string; time: string }[];
}

// ─── Avatar Colors ──────────────────────────────────────────────

export const AVATAR_COLORS = [
  "#2E5C8A", "#D4732A", "#4A7C59", "#8B5CF6",
  "#EC4899", "#F59E0B", "#06B6D4", "#EF4444",
];

// ─── Posts ──────────────────────────────────────────────────────

export const posts: Post[] = [
  {
    id: "p1",
    room: "hyperfokus-talk",
    author: "Marie",
    city: "Berlin",
    text: "Seit drei Tagen lerne ich alles über Bonsai-Bäume. Ich habe schon vier bestellt. Mein Balkon ist zu klein. Hilfe.",
    hoursAgo: 2,
    reactions: { fuehlIch: 23, verstehe: 15, hilfreich: 3 },
    comments: 7,
  },
  {
    id: "p2",
    room: "hyperfokus-talk",
    author: "Jonas",
    city: "Hamburg",
    text: "Kennt jemand dieses Gefühl, wenn der Hyperfokus nachlässt und man mit 14 offenen Browser-Tabs dasitzt und nicht weiß, was man eigentlich wollte?",
    hoursAgo: 4,
    reactions: { fuehlIch: 47, verstehe: 31, hilfreich: 5 },
    comments: 12,
  },
  {
    id: "p3",
    room: "hyperfokus-talk",
    author: "Lena",
    city: "München",
    text: "Neuer Hyperfokus: Töpfern. Habe letzte Woche angefangen, heute steht ein halbes Geschirr-Set in meiner Küche. Mein Partner fragt sich, ob wir ein Restaurant aufmachen.",
    hoursAgo: 6,
    reactions: { fuehlIch: 34, verstehe: 12, hilfreich: 8 },
    comments: 9,
  },
  {
    id: "p4",
    room: "hyperfokus-talk",
    author: "Finn",
    city: "Köln",
    text: "Pro-Tipp: Wenn der Hyperfokus kickt, direkt eine Timer stellen. Nicht um aufzuhören, sondern um wenigstens Wasser zu trinken.",
    hoursAgo: 8,
    reactions: { fuehlIch: 56, verstehe: 22, hilfreich: 41 },
    comments: 15,
  },
  {
    id: "p5",
    room: "hyperfokus-talk",
    author: "Nora",
    city: "Frankfurt",
    text: "Mein Hyperfokus wechselt im Schnitt alle 2-3 Wochen. Ich hab inzwischen ein Lager mit Materialien für: Stricken, Aquarellmalen, Ukulele, Programmieren, und Fermentieren. Mein Keller ist voll.",
    hoursAgo: 12,
    reactions: { fuehlIch: 62, verstehe: 38, hilfreich: 7 },
    comments: 21,
  },
  {
    id: "p6",
    room: "alltag",
    author: "Tom",
    city: "Stuttgart",
    text: "Heute Morgen: Wollte kurz die Küche aufräumen. 3 Stunden später hab ich die gesamte Gewürzschublade nach Alphabet sortiert und eine Excel-Tabelle mit Ablaufdaten erstellt.",
    hoursAgo: 1,
    reactions: { fuehlIch: 38, verstehe: 28, hilfreich: 4 },
    comments: 11,
  },
  {
    id: "p7",
    room: "alltag",
    author: "Sarah",
    city: "Düsseldorf",
    text: "Kleiner Reminder: Du musst nicht jeden Tag produktiv sein. Manche Tage sind dafür da, im Bett zu liegen und Katzenvideos zu schauen. Das ist auch okay.",
    hoursAgo: 3,
    reactions: { fuehlIch: 71, verstehe: 45, hilfreich: 33 },
    comments: 8,
  },
  {
    id: "p8",
    room: "alltag",
    author: "Max",
    city: "Leipzig",
    text: "Steuererklärung seit 6 Monaten offen. Heute endlich angefangen. Bin nach 20 Minuten bei YouTube gelandet, wie man Steuern in anderen Ländern macht. Jetzt weiß ich alles über das Steuersystem von Estland.",
    hoursAgo: 5,
    reactions: { fuehlIch: 44, verstehe: 35, hilfreich: 2 },
    comments: 14,
  },
  {
    id: "p9",
    room: "alltag",
    author: "Lisa",
    city: "Mannheim",
    text: "Hab mir Body Doubling als Konzept erklären lassen und jetzt sitzt meine beste Freundin neben mir während ich Papierkram mache. Game changer. Ernsthaft.",
    hoursAgo: 7,
    reactions: { fuehlIch: 29, verstehe: 18, hilfreich: 52 },
    comments: 16,
  },
  {
    id: "p10",
    room: "alltag",
    author: "David",
    city: "Nürnberg",
    text: "Tipp der mir hilft: Klamotten abends rauslegen. Klingt banal, spart mir morgens 30 Minuten Entscheidungs-Overwhelm.",
    hoursAgo: 10,
    reactions: { fuehlIch: 33, verstehe: 21, hilfreich: 47 },
    comments: 6,
  },
  {
    id: "p11",
    room: "lounge",
    author: "Mia",
    city: "Freiburg",
    text: "Unpopuläre Meinung: ADHS ist nicht meine Superkraft. Es ist anstrengend. Aber ich hab gelernt, damit zu leben, und manchmal ist es sogar richtig cool.",
    hoursAgo: 2,
    reactions: { fuehlIch: 89, verstehe: 54, hilfreich: 12 },
    comments: 23,
  },
  {
    id: "p12",
    room: "lounge",
    author: "Alex",
    city: "Berlin",
    text: "Wer hat Bock auf ein spontanes Online-Coworking heute Abend? Jeder macht sein Ding, Kamera an, Mikro stumm. Einfach zusammen existieren.",
    hoursAgo: 1,
    reactions: { fuehlIch: 15, verstehe: 8, hilfreich: 22 },
    comments: 31,
  },
  {
    id: "p13",
    room: "lounge",
    author: "Paula",
    city: "Wien",
    text: "Frage an alle: Was ist euer aktueller Comfort-Snack? Ich bin bei Erdnussbutter direkt aus dem Glas.",
    hoursAgo: 4,
    reactions: { fuehlIch: 27, verstehe: 19, hilfreich: 3 },
    comments: 28,
  },
  {
    id: "p14",
    room: "lounge",
    author: "Ben",
    city: "Zürich",
    text: "Tipp: Noise-Cancelling-Kopfhörer ohne Musik. Einfach Stille. Mein Gehirn beruhigt sich sofort um 50%.",
    hoursAgo: 6,
    reactions: { fuehlIch: 41, verstehe: 25, hilfreich: 38 },
    comments: 10,
  },
  {
    id: "p15",
    room: "lounge",
    author: "Carla",
    city: "Hamburg",
    text: "Neulich meiner Therapeutin erklärt, was Doom Scrolling ist. Sie hat es gegoogelt. Vor mir. In der Sitzung. Ich liebe diese Frau.",
    hoursAgo: 9,
    reactions: { fuehlIch: 52, verstehe: 33, hilfreich: 7 },
    comments: 19,
  },
  {
    id: "p16",
    room: "hyperfokus-talk",
    author: "Robin",
    city: "Heidelberg",
    text: "Aktueller Hyperfokus: Mechanische Tastaturen. Ich habe 47 Tabs offen, 3 Subreddits abonniert und eine Tabelle mit Switch-Vergleichen erstellt. Das erste Board ist schon bestellt.",
    hoursAgo: 3,
    reactions: { fuehlIch: 31, verstehe: 19, hilfreich: 11 },
    comments: 8,
  },
  {
    id: "p17",
    room: "alltag",
    author: "Jana",
    city: "München",
    text: "Hab heute 3 Termine vergessen. Trotz Kalender-App. Trotz Erinnerungen. Trotz Post-Its. Mein Gehirn hat einfach beschlossen, dass heute ein freier Tag ist.",
    hoursAgo: 2,
    reactions: { fuehlIch: 55, verstehe: 42, hilfreich: 3 },
    comments: 13,
  },
];

// ─── Events ─────────────────────────────────────────────────────

export const events: Event[] = [
  {
    id: "e1",
    title: "ADHS-Stammtisch Mannheim",
    date: "Sa, 14. Juni 2025",
    time: "18:00",
    location: "Café Lido, Mannheim",
    description: "Offener Stammtisch. Kein Programm, kein Druck. Einfach da sein, reden oder zuhören. Neurodivergente und Allies willkommen.",
    organizer: "Marie",
    interested: 23,
    type: "vor-ort",
  },
  {
    id: "e2",
    title: "Online Coworking: Steuererklärung zusammen durchziehen",
    date: "Mi, 11. Juni 2025",
    time: "19:00",
    location: "Zoom (Link nach Anmeldung)",
    description: "Body Doubling für Papierkram. Kamera an, Mikro stumm. Wir machen das zusammen. Niemand muss alleine leiden.",
    organizer: "Alex",
    interested: 41,
    type: "online",
  },
  {
    id: "e3",
    title: "Hyperfokus Show & Tell",
    date: "Fr, 20. Juni 2025",
    time: "20:00",
    location: "Online (Google Meet)",
    description: "Zeig uns deinen aktuellen Hyperfokus! 5 Minuten pro Person, danach Fragen. Letzte Woche: Pilzzucht, Kalligraphie und Speedcubing.",
    organizer: "Nora",
    interested: 35,
    type: "online",
  },
  {
    id: "e4",
    title: "ADHS & Kreativität Workshop",
    date: "Sa, 28. Juni 2025",
    time: "14:00",
    location: "Kulturzentrum, Frankfurt",
    description: "Workshop mit praktischen Übungen: Wie du deinen Hyperfokus kreativ nutzt, ohne auszubrennen. Materialien werden gestellt.",
    organizer: "Lena",
    interested: 18,
    type: "vor-ort",
  },
  {
    id: "e5",
    title: "Neurodivergent Hiking im Odenwald",
    date: "So, 6. Juli 2025",
    time: "10:00",
    location: "Treffpunkt: Heidelberg Hbf",
    description: "Leichte Wanderung, eigenes Tempo. Wer quatschen will, quatscht. Wer Stille braucht, läuft einfach mit. Keine Leistung, nur Natur.",
    organizer: "Finn",
    interested: 27,
    type: "vor-ort",
  },
  {
    id: "e6",
    title: "ADHS-Diagnose: Was jetzt? (Info-Abend)",
    date: "Do, 19. Juni 2025",
    time: "19:30",
    location: "Online (Zoom)",
    description: "Frisch diagnostiziert oder vermutest du ADHS? Erfahrene Community-Mitglieder teilen ihre Wege. Keine Beratung, echte Erfahrungen.",
    organizer: "Sarah",
    interested: 56,
    type: "online",
  },
];

// ─── Profiles (for Connections) ─────────────────────────────────

export const profiles: Profile[] = [
  {
    id: "u1",
    name: "Marie",
    age: 29,
    gender: "w",
    city: "Berlin",
    hyperfokus: "Bonsai-Bäume",
    antwortzeit: "Antwortet meistens innerhalb 2-3 Tagen. Das ist normal hier.",
    kommunikationsstil: "Sprachnachrichten-Fan, schreibt in Gedankenströmen",
    wasSuche: "Jemand zum Pflanzen-Nerden und ehrliche Gespräche über den ganzen Rest",
    eisbrecher: [
      "Welcher Baum wärst du und warum?",
      "Was war dein letzter 3-Uhr-nachts-Wikipedia-Rabbit-Hole?",
      "Hast du auch so ein Ding mit Listen, die du nie abarbeitest?",
    ],
    avatarColor: AVATAR_COLORS[0],
    hasVibedYou: true,
  },
  {
    id: "u2",
    name: "Jonas",
    age: 34,
    gender: "m",
    city: "Hamburg",
    hyperfokus: "Mechanische Uhren",
    antwortzeit: "Antwortet meistens am selben Tag, wenn er sein Handy findet.",
    kommunikationsstil: "Kurze Nachrichten, dafür öfter. Mag Voice-Calls.",
    wasSuche: "Leute die verstehen, dass 'gleich' manchmal 3 Stunden bedeutet",
    eisbrecher: [
      "Was ist das Unnützeste, das du diese Woche gelernt hast?",
      "Wie viele Hobbys hast du aktuell parallel laufen?",
      "Analog oder digital? Und warum ist die Antwort immer 'beides'?",
    ],
    avatarColor: AVATAR_COLORS[1],
    hasVibedYou: true,
  },
  {
    id: "u3",
    name: "Lena",
    age: 27,
    gender: "w",
    city: "München",
    hyperfokus: "Töpfern",
    antwortzeit: "Antwortet in Schüben. Mal sofort, mal nach 2 Tagen. Kein Ghosting.",
    kommunikationsstil: "Schreibt lange, durchdachte Nachrichten. Liebt Deep Talks.",
    wasSuche: "Kreative Seelen, die verstehen, dass Chaos auch eine Ordnung sein kann",
    eisbrecher: [
      "Was machst du, wenn der Hyperfokus plötzlich weg ist?",
      "Hast du ein kreatives Projekt, das du nie fertig gemacht hast?",
      "Ton oder Holz? Was fühlt sich besser an?",
    ],
    avatarColor: AVATAR_COLORS[2],
  },
  {
    id: "u4",
    name: "Finn",
    age: 31,
    gender: "m",
    city: "Köln",
    hyperfokus: "Trail Running",
    antwortzeit: "Antwortet meistens abends. Tagsüber ist er draußen.",
    kommunikationsstil: "Direkt, herzlich, ohne Smalltalk. Mag Treffen im echten Leben.",
    wasSuche: "Abenteuer-Buddies und Menschen, die auch mal leise sein können",
    eisbrecher: [
      "Berge oder Meer?",
      "Was ist dein Reset-Knopf, wenn alles zu viel wird?",
      "Spontan-Aktion: ja oder nein?",
    ],
    avatarColor: AVATAR_COLORS[3],
  },
  {
    id: "u5",
    name: "Nora",
    age: 26,
    gender: "w",
    city: "Frankfurt",
    hyperfokus: "Podcasts über True Crime",
    antwortzeit: "Antwortet schnell. Hat das Handy eh immer in der Hand.",
    kommunikationsstil: "Schickt Memes, Sprachnachrichten und Links. Alles gleichzeitig.",
    wasSuche: "Jemand zum Lachen, der versteht, warum ich 17 Podcast-Abos habe",
    eisbrecher: [
      "Welcher Podcast hat dein Leben verändert?",
      "Was ist dein guilty pleasure?",
      "Bist du Team 'zu viele Tabs offen' oder Team 'ein Tab reicht'?",
    ],
    avatarColor: AVATAR_COLORS[4],
  },
  {
    id: "u6",
    name: "Tom",
    age: 33,
    gender: "m",
    city: "Stuttgart",
    hyperfokus: "Sourdough-Brot backen",
    antwortzeit: "Antwortet meistens innerhalb eines Tages. Geduld wird belohnt.",
    kommunikationsstil: "Schreibt gerne, nimmt sich Zeit für Antworten. Kein Fan von Eile.",
    wasSuche: "Menschen, die kochen, backen oder einfach gutes Essen mögen",
    eisbrecher: [
      "Was ist dein Comfort Food?",
      "Hast du schon mal Sauerteig angesetzt?",
      "Kochen als Meditation, kennst du das?",
    ],
    avatarColor: AVATAR_COLORS[5],
  },
  {
    id: "u7",
    name: "Mia",
    age: 28,
    gender: "w",
    city: "Freiburg",
    hyperfokus: "Indie-Games entwickeln",
    antwortzeit: "Antwortet unregelmäßig. Im Flow-State nicht erreichbar. Kein Ghosting, versprochen.",
    kommunikationsstil: "Text preferred. Schickt gerne Screenshots von dem, woran sie gerade arbeitet.",
    wasSuche: "Nerdy Connections, die verstehen, dass 'kurz was coden' 8 Stunden dauern kann",
    eisbrecher: [
      "Welches Spiel hat dich zuletzt komplett gefangen?",
      "Kreativ am Morgen oder nachts um 2?",
      "Pixel Art oder Vector? There is only one right answer.",
    ],
    avatarColor: AVATAR_COLORS[6],
    hasVibedYou: true,
  },
  {
    id: "u8",
    name: "Sarah",
    age: 30,
    gender: "w",
    city: "Düsseldorf",
    hyperfokus: "Aquarellmalerei",
    antwortzeit: "Antwortet meistens innerhalb von 1-2 Tagen. Malt gerade wahrscheinlich.",
    kommunikationsstil: "Warm, empathisch, schreibt gerne längere Nachrichten.",
    wasSuche: "Kreative Menschen, tiefe Gespräche, und jemand der auch mal still sein kann",
    eisbrecher: [
      "Welche Farbe beschreibt deinen heutigen Tag?",
      "Hast du ein Kunstwerk, das dich emotional umgehauen hat?",
      "Kreativität und ADHS: Fluch oder Segen?",
    ],
    avatarColor: AVATAR_COLORS[7],
  },
];

// ─── Conversations (for Messages) ───────────────────────────────

export const conversations: Conversation[] = [
  {
    id: "c1",
    profileId: "u1",
    name: "Marie",
    lastMessage: "Haha ja, mein Ficus hat auch schon bessere Tage gesehen",
    unread: true,
    antworthinweis: "Marie antwortet meistens innerhalb 2-3 Tagen. Das ist normal hier.",
    messages: [
      { from: "them", text: "Hey! Hab gesehen, dass du auch in Pflanzen vertieft bist?", time: "Gestern, 14:23" },
      { from: "me", text: "Ja! Aktuell Bonsai-Phase. Mein dritter Versuch einen Ficus am Leben zu halten.", time: "Gestern, 16:45" },
      { from: "them", text: "Haha ja, mein Ficus hat auch schon bessere Tage gesehen", time: "Heute, 10:12" },
    ],
  },
  {
    id: "c2",
    profileId: "u4",
    name: "Finn",
    lastMessage: "Lass mal nächste Woche eine Runde drehen!",
    unread: false,
    antworthinweis: "Finn antwortet meistens abends. Tagsüber ist er draußen.",
    messages: [
      { from: "me", text: "Hey Finn, bin auch Läufer! Welche Trails empfiehlst du rund um Köln?", time: "Mo, 19:30" },
      { from: "them", text: "Oh nice! Wahner Heide ist mega. Und der Königsforst für längere Runden.", time: "Mo, 21:15" },
      { from: "me", text: "Cool, danke! Bin nächste Woche in Köln.", time: "Di, 08:20" },
      { from: "them", text: "Lass mal nächste Woche eine Runde drehen!", time: "Di, 20:45" },
    ],
  },
  {
    id: "c3",
    profileId: "u7",
    name: "Mia",
    lastMessage: "Hab gerade den Prototyp fertig. Willst du testen?",
    unread: true,
    antworthinweis: "Mia antwortet unregelmäßig. Im Flow-State nicht erreichbar.",
    messages: [
      { from: "them", text: "Hey! Du bist auch Game-Dev-interessiert?", time: "Sa, 22:10" },
      { from: "me", text: "Ja, hab mal mit Unity rumgespielt. Du machst Indie-Games?", time: "So, 11:30" },
      { from: "them", text: "Genau! Gerade an einem Puzzle-Platformer. In Godot.", time: "So, 23:45" },
      { from: "me", text: "Oh cool, Godot wollte ich auch mal ausprobieren!", time: "Mo, 09:00" },
      { from: "them", text: "Hab gerade den Prototyp fertig. Willst du testen?", time: "Heute, 02:30" },
    ],
  },
  {
    id: "c4",
    profileId: "u8",
    name: "Sarah",
    lastMessage: "Das mit den Farben und Emotionen ist so ein Ding bei mir...",
    unread: false,
    antworthinweis: "Sarah antwortet meistens innerhalb von 1-2 Tagen.",
    messages: [
      { from: "me", text: "Hey Sarah! Deine Aquarelle sind wunderschön.", time: "Do, 15:00" },
      { from: "them", text: "Danke! Das Malen hilft mir mega beim Runterkommen.", time: "Fr, 12:30" },
      { from: "them", text: "Das mit den Farben und Emotionen ist so ein Ding bei mir...", time: "Fr, 12:32" },
    ],
  },
];

// ─── Room Labels ────────────────────────────────────────────────

export const ROOMS = [
  { id: "hyperfokus-talk" as const, label: "Hyperfokus-Talk" },
  { id: "alltag" as const, label: "Alltag" },
  { id: "lounge" as const, label: "Lounge" },
];
