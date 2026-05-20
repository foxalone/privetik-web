import Link from "next/link";

const WHY_ITEMS = [
  {
    emoji: "🎮",
    title: "כֵּיף וּמַשְׂחַקִי",
    text: "שִׁיעוּרִים קְצָרִים וְצִבְעוֹנִיִּים שֶׁמּוּתְאָמִים לַיְלָדִים",
  },
  {
    emoji: "⭐",
    title: "צוֹעֲדִים בְּקֶצֶב שֶׁלָּכֶם",
    text: "כָּל שִׁיעוּר לוֹקֵחַ פָּחוֹת מ-5 דַּקּוֹת",
  },
  {
    emoji: "👨‍👩‍👧",
    title: "לְכָל הַמִּשְׁפָּחָה",
    text: "יְלָדִים, הוֹרִים וְסָבָּא-סָבְתָּא יְכוֹלִים לִלְמֹד יַחַד",
  },
];

const HOW_ITEMS = [
  { step: "1", emoji: "👀", text: "רוֹאִים מִילָּה בְּרוּסִית" },
  { step: "2", emoji: "🤔", text: "בּוֹחֲרִים אֶת הַתַּרְגּוּם הַנָּכוֹן" },
  { step: "3", emoji: "🎉", text: "מְקַבְּלִים נְקֻדּוֹת XP" },
];

const FIRST_WORDS = [
  { russian: "Привет", hebrew: "שָׁלוֹם", emoji: "👋" },
  { russian: "Пока", hebrew: "לְהִתְרָאוֹת", emoji: "🙋" },
  { russian: "Спасибо", hebrew: "תּוֹדָה", emoji: "🙏" },
  { russian: "Да", hebrew: "כֵּן", emoji: "✅" },
  { russian: "Нет", hebrew: "לֹא", emoji: "❌" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#fffbf5]">
      {/* ───── Navbar ───── */}
      <header
        className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100 header-safe"
      >
        <div className="max-w-4xl mx-auto px-4 h-14 sm:h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🐻</span>
            <span className="font-black text-lg sm:text-xl text-blue-600">פריבטיק</span>
          </div>
          <Link
            href="/app"
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold px-4 sm:px-5 py-2.5 rounded-2xl text-sm transition-all shadow-[0_3px_0_0_#1d4ed8] active:shadow-none active:translate-y-0.5 tap-target flex items-center"
          >
            לְהַתְחִיל לִלְמֹד
          </Link>
        </div>
      </header>

      {/* ───── Hero ───── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-500 to-purple-600 text-white">
        <div className="absolute top-0 left-0 w-56 sm:w-72 h-56 sm:h-72 bg-yellow-400/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-56 sm:w-72 h-56 sm:h-72 bg-purple-400/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-4 py-12 sm:py-20 text-center">
          <div className="text-6xl sm:text-8xl mb-4 sm:mb-6 animate-bounce-slow inline-block">🐻</div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black mb-3 sm:mb-4 tracking-tight">
            פריבטיק
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-blue-100 font-medium mb-8 sm:mb-10 text-balance leading-relaxed px-2">
            רוּסִית לַיְלָדִים, שִׁיעוּר אֶחָד קָטָן בְּכָל פַּעַם
          </p>

          <Link
            href="/app"
            className="inline-flex items-center gap-2 sm:gap-3 bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-black text-lg sm:text-xl px-7 sm:px-10 py-4 sm:py-5 rounded-3xl shadow-[0_6px_0_0_#92400e] active:shadow-none active:translate-y-1.5 transition-all"
          >
            🚀 לְהַתְחִיל לִלְמֹד עַכְשָׁיו
          </Link>

          <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-blue-200">
            <span>✨ חִינָּמִי לְחַלּוּטִין</span>
            <span className="hidden sm:inline">•</span>
            <span>📱 עוֹבֵד בְּכָל מַכְשִׁיר</span>
            <span className="hidden sm:inline">•</span>
            <span>🎯 בְּלִי הִרְשָׁמָה</span>
          </div>
        </div>

        <svg
          className="w-full h-12 sm:h-16 text-[#fffbf5]"
          viewBox="0 0 1440 64"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <path d="M0,32 C360,64 1080,0 1440,32 L1440,64 L0,64 Z" />
        </svg>
      </section>

      {/* ───── Why Privetik ───── */}
      <section className="max-w-4xl mx-auto px-4 py-12 sm:py-16">
        <h2 className="text-2xl sm:text-3xl font-black text-center text-gray-800 mb-8 sm:mb-10">
          לָמָּה לִבְחוֹר בְּפְרִיבְטִיק?
        </h2>
        <div className="grid sm:grid-cols-3 gap-4 sm:gap-6">
          {WHY_ITEMS.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-3xl p-6 sm:p-7 shadow-sm border border-gray-100 text-center"
            >
              <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">{item.emoji}</div>
              <h3 className="font-black text-base sm:text-lg text-gray-800 mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ───── How it works ───── */}
      <section className="bg-blue-50 border-y border-blue-100 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-black text-center text-gray-800 mb-8 sm:mb-10">
            אֵיךְ זֶה עוֹבֵד?
          </h2>
          <div className="grid sm:grid-cols-3 gap-6 sm:gap-6">
            {HOW_ITEMS.map((item) => (
              <div key={item.step} className="flex sm:flex-col items-center sm:text-center gap-4">
                <div className="relative flex-shrink-0">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-blue-500 text-white rounded-2xl flex items-center justify-center text-2xl sm:text-3xl shadow-[0_4px_0_0_#1d4ed8]">
                    {item.emoji}
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 sm:w-7 sm:h-7 bg-yellow-400 text-gray-800 text-xs font-black rounded-full flex items-center justify-center border-2 border-white">
                    {item.step}
                  </div>
                </div>
                <p className="font-bold text-gray-700 text-base">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── First Skills preview ───── */}
      <section className="max-w-4xl mx-auto px-4 py-12 sm:py-16">
        <h2 className="text-2xl sm:text-3xl font-black text-center text-gray-800 mb-2 sm:mb-3">
          הַמִּילִּים הָרִאשׁוֹנוֹת שֶׁתִּלְמְדוּ
        </h2>
        <p className="text-center text-gray-500 text-sm sm:text-base mb-8 sm:mb-10">
          כָּל שִׁיעוּר מְלַמֵּד 5 מִילִּים חֲדָשׁוֹת עִם תִּרְגּוּל אִינְטֶרָקְטִיבִי
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {FIRST_WORDS.map((word) => (
            <div
              key={word.russian}
              className="bg-white border-2 border-gray-100 rounded-2xl p-4 text-center hover:border-blue-300 transition-all"
            >
              <div className="text-3xl mb-2">{word.emoji}</div>
              <div className="font-black text-blue-700 text-lg" dir="ltr">
                {word.russian}
              </div>
              <div className="text-gray-500 text-sm font-medium mt-1">
                {word.hebrew}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 sm:mt-12 text-center">
          <Link
            href="/app"
            className="inline-flex items-center gap-2 sm:gap-3 bg-blue-500 hover:bg-blue-600 text-white font-black text-lg px-8 sm:px-10 py-4 rounded-3xl shadow-[0_4px_0_0_#1d4ed8] active:shadow-none active:translate-y-1 transition-all"
          >
            🐻 מַתְחִילִים עַכְשָׁיו!
          </Link>
        </div>
      </section>

      {/* ───── Footer ───── */}
      <footer className="bg-gray-800 text-gray-400 py-8 sm:py-10 text-center text-sm">
        <div className="text-2xl mb-3">🐻</div>
        <p className="font-bold text-white text-base mb-1">פריבטיק</p>
        <p>רוּסִית לַיְלָדִים, בְּעִבְרִית, בְּצוּרָה כֵּיפִית</p>
      </footer>
    </div>
  );
}
