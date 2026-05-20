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
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🐻</span>
            <span className="font-black text-xl text-blue-600">פריבטיק</span>
          </div>
          <Link
            href="/app"
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold px-5 py-2.5 rounded-2xl text-sm transition-all shadow-[0_3px_0_0_#1d4ed8] active:shadow-none active:translate-y-0.5"
          >
            לְהַתְחִיל לִלְמֹד
          </Link>
        </div>
      </header>

      {/* ───── Hero ───── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-500 to-purple-600 text-white">
        {/* Decorative blobs */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-yellow-400/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-400/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

        <div className="relative max-w-4xl mx-auto px-4 py-20 text-center">
          <div className="text-8xl mb-6 animate-bounce-slow inline-block">🐻</div>

          <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tight">
            פריבטיק
          </h1>

          <p className="text-xl md:text-2xl text-blue-100 font-medium mb-10 text-balance leading-relaxed">
            רוּסִית לַיְלָדִים, שִׁיעוּר אֶחָד קָטָן בְּכָל פַּעַם
          </p>

          <Link
            href="/app"
            className="inline-flex items-center gap-3 bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-black text-xl px-10 py-5 rounded-3xl shadow-[0_6px_0_0_#92400e] active:shadow-none active:translate-y-1.5 transition-all"
          >
            🚀 לְהַתְחִיל לִלְמֹד עַכְשָׁיו
          </Link>

          <div className="mt-8 flex items-center justify-center gap-6 text-sm text-blue-200">
            <span>✨ חִינָּמִי לְחַלּוּטִין</span>
            <span>•</span>
            <span>📱 עוֹבֵד בְּכָל מַכְשִׁיר</span>
            <span>•</span>
            <span>🎯 בְּלִי הִרְשָׁמָה</span>
          </div>
        </div>

        {/* Wave separator */}
        <svg
          className="w-full h-16 text-[#fffbf5]"
          viewBox="0 0 1440 64"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <path d="M0,32 C360,64 1080,0 1440,32 L1440,64 L0,64 Z" />
        </svg>
      </section>

      {/* ───── Why Privetik ───── */}
      <section className="max-w-4xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-black text-center text-gray-800 mb-10">
          לָמָּה לִבְחוֹר בְּפְרִיבְטִיק?
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {WHY_ITEMS.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-3xl p-7 shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow"
            >
              <div className="text-5xl mb-4">{item.emoji}</div>
              <h3 className="font-black text-lg text-gray-800 mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ───── How it works ───── */}
      <section className="bg-blue-50 border-y border-blue-100 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-black text-center text-gray-800 mb-10">
            אֵיךְ זֶה עוֹבֵד?
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {HOW_ITEMS.map((item) => (
              <div key={item.step} className="flex flex-col items-center text-center gap-4">
                <div className="relative">
                  <div className="w-16 h-16 bg-blue-500 text-white rounded-2xl flex items-center justify-center text-3xl shadow-[0_4px_0_0_#1d4ed8]">
                    {item.emoji}
                  </div>
                  <div className="absolute -top-2 -right-2 w-7 h-7 bg-yellow-400 text-gray-800 text-xs font-black rounded-full flex items-center justify-center border-2 border-white">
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
      <section className="max-w-4xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-black text-center text-gray-800 mb-3">
          הַמִּילִּים הָרִאשׁוֹנוֹת שֶׁתִּלְמְדוּ
        </h2>
        <p className="text-center text-gray-500 mb-10">
          כָּל שִׁיעוּר מְלַמֵּד 5 מִילִּים חֲדָשׁוֹת עִם תִּרְגּוּל אִינְטֶרָקְטִיבִי
        </p>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {FIRST_WORDS.map((word) => (
            <div
              key={word.russian}
              className="bg-white border-2 border-gray-100 rounded-2xl p-4 text-center hover:border-blue-300 hover:shadow-sm transition-all"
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

        <div className="mt-12 text-center">
          <Link
            href="/app"
            className="inline-flex items-center gap-3 bg-blue-500 hover:bg-blue-600 text-white font-black text-lg px-10 py-4 rounded-3xl shadow-[0_4px_0_0_#1d4ed8] active:shadow-none active:translate-y-1 transition-all"
          >
            🐻 מַתְחִילִים עַכְשָׁיו!
          </Link>
        </div>
      </section>

      {/* ───── Footer ───── */}
      <footer className="bg-gray-800 text-gray-400 py-10 text-center text-sm">
        <div className="text-2xl mb-3">🐻</div>
        <p className="font-bold text-white text-base mb-1">פריבטיק</p>
        <p>רוּסִית לַיְלָדִים, בְּעִבְרִית, בְּצוּרָה כֵּיפִית</p>
      </footer>
    </div>
  );
}
