export default function Newsletter({ authors }) {
  return (
    <section className="px-10 py-20">
      <div className="bg-[#111] border border-zinc-800 rounded-3xl p-16 flex flex-col items-center text-center max-w-3xl mx-auto">
        <div className="bg-orange-500 text-white w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
          <i className="fa-solid fa-envelope text-2xl"></i>
        </div>
        <h2 className="text-white text-4xl font-bold mb-4">
          اشترك في <span className="text-orange-500">نشرتنا الإخبارية</span>
        </h2>
        <p className="text-zinc-400 mb-8">احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني</p>

        <div className="flex gap-3 w-full mb-6">
          <button className="bg-orange-500 text-white px-8 py-3 rounded-xl font-medium hover:bg-orange-600 transition-all shrink-0">
            اشترك الآن
          </button>
          <input
            type="email"
            placeholder="أدخل بريدك الإلكتروني"
            className="flex-1 bg-[#1a1a1a] border border-zinc-700 rounded-xl px-4 py-3 text-white text-sm outline-none placeholder:text-zinc-500 focus:border-orange-500 transition-all text-right"
          />
        </div>

        <div className="flex items-center gap-6 text-zinc-500 text-xs">
          <span>إلغاء الاشتراك في أي وقت</span>
          <span>بدون إزعاج</span>
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {authors.map((a, i) => (
                <img key={i} src={a.avatar} className="w-6 h-6 rounded-full border border-zinc-800 object-cover" />
              ))}
            </div>
            <span>انضم لـ +10,000 مصور</span>
          </div>
        </div>
      </div>
    </section>
  );
}