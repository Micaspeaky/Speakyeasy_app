import { LangCode } from "./onboardingLanguages";

export type TopicId =

  | "tech" | "travel" | "music" | "movies" | "business"
  | "sports" | "art" | "food" | "science" | "fashion"
  | "gaming" | "books" | "history" | "eco" | "photo" | "philosophy";

export type DayId = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";
export type SlotId = "morning" | "afternoon" | "evening" | "night";

export const STEP56_TRANSLATIONS: Record<
  LangCode,
  {
    step5: string;
    of5: string;
    title5: string;
    subtitle5: string;
    minWarning: string;
    topics: Record<TopicId, string>;
    step6: string;
    of6: string;
    title6: string;
    subtitle6: string;
    daysLabel: string;
    slotsLabel: string;
    days: Record<DayId, string>;
    slots: Record<SlotId, { label: string; time: string }>;
    continueBtn: string;
    finishBtn: string;
    backBtn: string;
  }
> = {
  es: {
    step5: "PASO 5",
    of5: "5 de 6",
    title5: "¿Qué temas te interesan?",
    subtitle5: "Elegí al menos 3 para encontrar compañeros afines",
    minWarning: "Seleccioná al menos 3 temas",
    topics: {
      tech: "Tecnología", travel: "Viajes", music: "Música", movies: "Cine y series",
      business: "Negocios", sports: "Deportes", art: "Arte y diseño", food: "Gastronomía",
      science: "Ciencia", fashion: "Moda", gaming: "Gaming", books: "Literatura",
      history: "Historia", eco: "Medio ambiente", photo: "Fotografía", philosophy: "Filosofía",
    },
    step6: "PASO 6",
    of6: "6 de 6",
    title6: "¿Cuándo tenés disponibilidad?",
    subtitle6: "Te conectaremos con personas en tus mismos horarios",
    daysLabel: "DÍAS DE LA SEMANA",
    slotsLabel: "FRANJAS HORARIAS",
    days: { mon: "Lun", tue: "Mar", wed: "Mié", thu: "Jue", fri: "Vie", sat: "Sáb", sun: "Dom" },
    slots: {
      morning: { label: "Mañana", time: "08:00 - 12:00" },
      afternoon: { label: "Tarde", time: "12:00 - 17:00" },
      evening: { label: "Tardecita", time: "17:00 - 21:00" },
      night: { label: "Noche", time: "21:00 - 00:00" },
    },
    continueBtn: "Continuar",
    finishBtn: "Finalizar perfil",
    backBtn: "Atrás",
  },

  en: {
    step5: "STEP 5",
    of5: "5 of 6",
    title5: "What topics interest you?",
    subtitle5: "Choose at least 3 to find like-minded partners",
    minWarning: "Select at least 3 topics",
    topics: {
      tech: "Technology", travel: "Travel", music: "Music", movies: "Movies & TV",
      business: "Business", sports: "Sports", art: "Art & design", food: "Food & cooking",
      science: "Science", fashion: "Fashion", gaming: "Gaming", books: "Literature",
      history: "History", eco: "Environment", photo: "Photography", philosophy: "Philosophy",
    },
    step6: "STEP 6",
    of6: "6 of 6",
    title6: "When are you available?",
    subtitle6: "We'll match you with people in your same schedule",
    daysLabel: "DAYS OF THE WEEK",
    slotsLabel: "TIME BLOCKS",
    days: { mon: "Mon", tue: "Tue", wed: "Wed", thu: "Thu", fri: "Fri", sat: "Sat", sun: "Sun" },
    slots: {
      morning: { label: "Morning", time: "08:00 - 12:00" },
      afternoon: { label: "Afternoon", time: "12:00 - 17:00" },
      evening: { label: "Early evening", time: "17:00 - 21:00" },
      night: { label: "Night", time: "21:00 - 00:00" },
    },
    continueBtn: "Continue",
    finishBtn: "Finish profile",
    backBtn: "Back",
  },
  fr: {
    step5: "ÉTAPE 5",
    of5: "5 sur 6",
    title5: "Quels sujets t'intéressent ?",
    subtitle5: "Choisis-en au moins 3 pour trouver des partenaires proches",
    minWarning: "Sélectionne au moins 3 sujets",
    topics: {
      tech: "Technologie", travel: "Voyages", music: "Musique", movies: "Cinéma et séries",
      business: "Affaires", sports: "Sport", art: "Art et design", food: "Gastronomie",
      science: "Science", fashion: "Mode", gaming: "Jeux vidéo", books: "Littérature",
      history: "Histoire", eco: "Environnement", photo: "Photographie", philosophy: "Philosophie",
    },
    step6: "ÉTAPE 6",
    of6: "6 sur 6",
    title6: "Quand es-tu disponible ?",
    subtitle6: "Nous te connecterons avec des personnes sur tes créneaux",
    daysLabel: "JOURS DE LA SEMAINE",
    slotsLabel: "CRÉNEAUX HORAIRES",
    days: { mon: "Lun", tue: "Mar", wed: "Mer", thu: "Jeu", fri: "Ven", sat: "Sam", sun: "Dim" },
    slots: {
      morning: { label: "Matin", time: "08:00 - 12:00" },
      afternoon: { label: "Après-midi", time: "12:00 - 17:00" },
      evening: { label: "Fin de journée", time: "17:00 - 21:00" },
      night: { label: "Soir", time: "21:00 - 00:00" },
    },
    continueBtn: "Continuer",
    finishBtn: "Terminer le profil",
    backBtn: "Retour",
  },

  de: {
    step5: "SCHRITT 5", of5: "5 von 6", title5: "Welche Themen interessieren dich?",
    subtitle5: "Wähle mindestens 3 für passende Lernpartner", minWarning: "Wähle mindestens 3 Themen",
    topics: { tech: "Technologie", travel: "Reisen", music: "Musik", movies: "Filme & Serien", business: "Business", sports: "Sport", art: "Kunst & Design", food: "Gastronomie", science: "Wissenschaft", fashion: "Mode", gaming: "Gaming", books: "Literatur", history: "Geschichte", eco: "Umwelt", photo: "Fotografie", philosophy: "Philosophie" },
    step6: "SCHRITT 6", of6: "6 von 6", title6: "Wann hast du Zeit?", subtitle6: "Wir verbinden dich mit Personen zu deinen Zeiten",
    daysLabel: "WOCHENTAGE", slotsLabel: "ZEITFENSTER",
    days: { mon: "Mo", tue: "Di", wed: "Mi", thu: "Do", fri: "Fr", sat: "Sa", sun: "So" },
    slots: { morning: { label: "Morgen", time: "08:00 - 12:00" }, afternoon: { label: "Nachmittag", time: "12:00 - 17:00" }, evening: { label: "Abend", time: "17:00 - 21:00" }, night: { label: "Nacht", time: "21:00 - 00:00" } },
    continueBtn: "Weiter", finishBtn: "Profil abschließen", backBtn: "Zurück",
  },
  pt: {
    step5: "PASSO 5", of5: "5 de 6", title5: "Quais temas te interessam?",
    subtitle5: "Escolha pelo menos 3 para encontrar parceiros afins", minWarning: "Selecione pelo menos 3 temas",
    topics: { tech: "Tecnologia", travel: "Viagens", music: "Música", movies: "Filmes e séries", business: "Negócios", sports: "Esportes", art: "Arte e design", food: "Gastronomia", science: "Ciência", fashion: "Moda", gaming: "Gaming", books: "Literatura", history: "História", eco: "Meio ambiente", photo: "Fotografia", philosophy: "Filosofia" },
    step6: "PASSO 6", of6: "6 de 6", title6: "Quando você tem disponibilidade?", subtitle6: "Vamos conectar você com pessoas nos seus horários",
    daysLabel: "DIAS DA SEMANA", slotsLabel: "BLOCOS DE HORÁRIO",
    days: { mon: "Seg", tue: "Ter", wed: "Qua", thu: "Qui", fri: "Sex", sat: "Sáb", sun: "Dom" },
    slots: { morning: { label: "Manhã", time: "08:00 - 12:00" }, afternoon: { label: "Tarde", time: "12:00 - 17:00" }, evening: { label: "Fim de tarde", time: "17:00 - 21:00" }, night: { label: "Noite", time: "21:00 - 00:00" } },
    continueBtn: "Continuar", finishBtn: "Finalizar perfil", backBtn: "Voltar",
  },
  it: {
    step5: "PASSO 5", of5: "5 di 6", title5: "Quali argomenti ti interessano?",
    subtitle5: "Scegline almeno 3 per trovare compagni affini", minWarning: "Seleziona almeno 3 argomenti",
    topics: { tech: "Tecnologia", travel: "Viaggi", music: "Musica", movies: "Cinema e serie", business: "Business", sports: "Sport", art: "Arte e design", food: "Gastronomia", science: "Scienza", fashion: "Moda", gaming: "Gaming", books: "Letteratura", history: "Storia", eco: "Ambiente", photo: "Fotografia", philosophy: "Filosofia" },
    step6: "PASSO 6", of6: "6 di 6", title6: "Quando sei disponibile?", subtitle6: "Ti collegheremo con persone nei tuoi stessi orari",
    daysLabel: "GIORNI DELLA SETTIMANA", slotsLabel: "FASCE ORARIE",
    days: { mon: "Lun", tue: "Mar", wed: "Mer", thu: "Gio", fri: "Ven", sat: "Sab", sun: "Dom" },
    slots: { morning: { label: "Mattina", time: "08:00 - 12:00" }, afternoon: { label: "Pomeriggio", time: "12:00 - 17:00" }, evening: { label: "Tardo pomeriggio", time: "17:00 - 21:00" }, night: { label: "Sera", time: "21:00 - 00:00" } },
    continueBtn: "Continua", finishBtn: "Completa profilo", backBtn: "Indietro",
  },
  tr: {
    step5: "ADIM 5", of5: "5 / 6", title5: "Hangi konular ilgini çekiyor?",
    subtitle5: "Ortak ilgi alanlarına sahip kişiler için en az 3 seç", minWarning: "En az 3 konu seç",
    topics: { tech: "Teknoloji", travel: "Seyahat", music: "Müzik", movies: "Film ve diziler", business: "İş dünyası", sports: "Spor", art: "Sanat ve tasarım", food: "Gastronomi", science: "Bilim", fashion: "Moda", gaming: "Oyun", books: "Edebiyat", history: "Tarih", eco: "Çevre", photo: "Fotoğrafçılık", philosophy: "Felsefe" },
    step6: "ADIM 6", of6: "6 / 6", title6: "Ne zaman müsaitsin?", subtitle6: "Seni aynı saatlerde müsait kişilerle eşleştireceğiz",
    daysLabel: "HAFTANIN GÜNLERİ", slotsLabel: "SAAT ARALIKLARI",
    days: { mon: "Pzt", tue: "Sal", wed: "Çar", thu: "Per", fri: "Cum", sat: "Cmt", sun: "Paz" },
    slots: { morning: { label: "Sabah", time: "08:00 - 12:00" }, afternoon: { label: "Öğleden sonra", time: "12:00 - 17:00" }, evening: { label: "Akşamüstü", time: "17:00 - 21:00" }, night: { label: "Gece", time: "21:00 - 00:00" } },
    continueBtn: "Devam et", finishBtn: "Profili tamamla", backBtn: "Geri",
  },
  ko: {
    step5: "5단계", of5: "5 / 6", title5: "어떤 주제에 관심이 있나요?",
    subtitle5: "비슷한 관심사의 파트너를 찾으려면 최소 3개를 선택하세요", minWarning: "최소 3개의 주제를 선택하세요",
    topics: { tech: "기술", travel: "여행", music: "음악", movies: "영화 및 시리즈", business: "비즈니스", sports: "스포츠", art: "예술 및 디자인", food: "미식", science: "과학", fashion: "패션", gaming: "게임", books: "문학", history: "역사", eco: "환경", photo: "사진", philosophy: "철학" },
    step6: "6단계", of6: "6 / 6", title6: "언제 시간이 가능하신가요?", subtitle6: "같은 시간대에 가능한 파트너와 연결해 드립니다",
    daysLabel: "요일 선택", slotsLabel: "시간대 선택",
    days: { mon: "월", tue: "화", wed: "수", thu: "목", fri: "금", sat: "토", sun: "일" },
    slots: { morning: { label: "오전", time: "08:00 - 12:00" }, afternoon: { label: "오후", time: "12:00 - 17:00" }, evening: { label: "저녁", time: "17:00 - 21:00" }, night: { label: "밤", time: "21:00 - 00:00" } },
    continueBtn: "계속하기", finishBtn: "프로필 완료", backBtn: "뒤로",
  },
  ja: {
    step5: "ステップ 5", of5: "5 / 6", title5: "どんなトピックに興味がありますか？",
    subtitle5: "気の合うパートナーを見つけるため3つ以上選んでください", minWarning: "3つ以上のトピックを選択してください",
    topics: { tech: "テクノロジー", travel: "旅行", music: "音楽", movies: "映画・ドラマ", business: "ビジネス", sports: "スポーツ", art: "アート・デザイン", food: "グルメ", science: "科学", fashion: "ファッション", gaming: "ゲーム", books: "文学", history: "歴史", eco: "環境", photo: "写真", philosophy: "哲学" },
    step6: "ステップ 6", of6: "6 / 6", title6: "いつ時間が空いていますか？", subtitle6: "同じ時間帯に話せるパートナーとマッチングします",
    daysLabel: "曜日", slotsLabel: "時間帯",
    days: { mon: "月", tue: "火", wed: "水", thu: "木", fri: "金", sat: "土", sun: "日" },
    slots: { morning: { label: "朝", time: "08:00 - 12:00" }, afternoon: { label: "昼", time: "12:00 - 17:00" }, evening: { label: "夕方", time: "17:00 - 21:00" }, night: { label: "夜", time: "21:00 - 00:00" } },
    continueBtn: "続ける", finishBtn: "プロフィールを完了", backBtn: "戻る",
  },
};
