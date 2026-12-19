export type LangCode = "es" | "en" | "fr" | "de" | "pt" | "it" | "tr" | "ko" | "ja";

export interface LanguageOption {
  code: LangCode;
  flag: string;
  nativeName: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: "es", flag: "🇪🇸", nativeName: "Español" },
  { code: "en", flag: "🇺🇸", nativeName: "English" },
  { code: "fr", flag: "🇫🇷", nativeName: "Français" },
  { code: "de", flag: "🇩🇪", nativeName: "Deutsch" },
  { code: "pt", flag: "🇧🇷", nativeName: "Português" },
  { code: "it", flag: "🇮🇹", nativeName: "Italiano" },
  { code: "tr", flag: "🇹🇷", nativeName: "Türkçe" },
  { code: "ko", flag: "🇰🇷", nativeName: "한국어" },
  { code: "ja", flag: "🇯🇵", nativeName: "日本語" },
];

export const STEP2_TRANSLATIONS: Record<
  LangCode,
  {
    step: string;
    of: string;
    title: string;
    subtitle: string;
    continueBtn: string;
    backBtn: string;
    names: Record<LangCode, string>;
  }
> = {
  es: {
    step: "PASO 2",
    of: "2 de 6",
    title: "¿Qué idioma querés aprender?",
    subtitle: "Podés agregar más después",
    continueBtn: "Continuar",
    backBtn: "Atrás",
    names: { es: "Español", en: "Inglés", fr: "Francés", de: "Alemán", pt: "Portugués", it: "Italiano", tr: "Turco", ko: "Coreano", ja: "Japonés" },
  },
  en: {
    step: "STEP 2",
    of: "2 of 6",
    title: "What language do you want to learn?",
    subtitle: "You can add more later",
    continueBtn: "Continue",
    backBtn: "Back",
    names: { es: "Spanish", en: "English", fr: "French", de: "German", pt: "Portuguese", it: "Italian", tr: "Turkish", ko: "Korean", ja: "Japanese" },
  },
  fr: {
    step: "ÉTAPE 2",
    of: "2 sur 6",
    title: "Quelle langue veux-tu apprendre ?",
    subtitle: "Tu pourras en ajouter d'autres plus tard",
    continueBtn: "Continuer",
    backBtn: "Retour",
    names: { es: "Espagnol", en: "Anglais", fr: "Français", de: "Allemand", pt: "Portugais", it: "Italien", tr: "Turc", ko: "Coréen", ja: "Japonais" },
  },
  de: {
    step: "SCHRITT 2",
    of: "2 von 6",
    title: "Welche Sprache möchtest du lernen?",
    subtitle: "Du kannst später weitere hinzufügen",
    continueBtn: "Weiter",
    backBtn: "Zurück",
    names: { es: "Spanisch", en: "Englisch", fr: "Französisch", de: "Deutsch", pt: "Portugiesisch", it: "Italienisch", tr: "Türkisch", ko: "Koreanisch", ja: "Japanisch" },
  },
  pt: {
    step: "PASSO 2",
    of: "2 de 6",
    title: "Qual idioma você quer aprender?",
    subtitle: "Você pode adicionar mais depois",
    continueBtn: "Continuar",
    backBtn: "Voltar",
    names: { es: "Espanhol", en: "Inglês", fr: "Francês", de: "Alemão", pt: "Português", it: "Italiano", tr: "Turco", ko: "Coreano", ja: "Japonês" },
  },
  it: {
    step: "PASSO 2",
    of: "2 di 6",
    title: "Che lingua vuoi imparare?",
    subtitle: "Puoi aggiungerne altre più tardi",
    continueBtn: "Continua",
    backBtn: "Indietro",
    names: { es: "Spagnolo", en: "Inglese", fr: "Francese", de: "Tedesco", pt: "Portoghese", it: "Italiano", tr: "Turco", ko: "Coreano", ja: "Giapponese" },
  },
  tr: {
    step: "ADIM 2",
    of: "2 / 6",
    title: "Hangi dili öğrenmek istiyorsun?",
    subtitle: "Daha sonra yenilerini ekleyebilirsin",
    continueBtn: "Devam et",
    backBtn: "Geri",
    names: { es: "İspanyolca", en: "İngilizce", fr: "Fransızca", de: "Almanca", pt: "Portekizce", it: "İtalyanca", tr: "Türkçe", ko: "Korece", ja: "Japonca" },
  },
  ko: {
    step: "2단계",
    of: "2 / 6",
    title: "어떤 언어를 배우고 싶나요?",
    subtitle: "나중에 더 추가할 수 있어요",
    continueBtn: "계속하기",
    backBtn: "뒤로",
    names: { es: "스페인어", en: "영어", fr: "프랑스어", de: "독일어", pt: "포르투갈어", it: "이탈리아어", tr: "터키어", ko: "한국어", ja: "일본어" },
  },
  ja: {
    step: "ステップ 2",
    of: "2 / 6",
    title: "どの言語を学びたいですか？",
    subtitle: "後からさらに追加できます",
    continueBtn: "続ける",
    backBtn: "戻る",
    names: { es: "スペイン語", en: "英語", fr: "フランス語", de: "ドイツ語", pt: "ポルトガル語", it: "イタリア語", tr: "トルコ語", ko: "韓国語", ja: "日本語" },
  },
};
