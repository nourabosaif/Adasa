
export default function CategoriesSection({ posts }) {
  const categories = [
    { name: "إضاءة", icon: "fa-gear" },
    { name: "بورتريه", icon: "fa-user" },
    { name: "مناظر طبيعية", icon: "fa-mountain" },
    { name: "تقنيات", icon: "fa-sliders" },
    { name: "معدات", icon: "fa-gear" },
  ].map(cat => ({
    ...cat,
    count: posts.filter(p => p.category === cat.name).length
  }));

  return (
    <section className="px-10 py-20">
      <div className="flex flex-col items-center text-center mb-12">
        <div className="flex items-center gap-2 bg-[#1e1a10] border border-orange-800 text-orange-400 px-4 py-2 rounded-full text-sm mb-6">
          <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
          <span className="w-2 h-2 bg-orange-300 rounded-full"></span>
          التصنيفات
        </div>
        <h2 className="text-white text-5xl font-bold mb-4">استكشف حسب الموضوع</h2>
        <p className="text-zinc-500">اعثر على محتوى مصمم حسب اهتماماتك</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {categories.map((cat, i) => (
          <div key={i} className="bg-[#111] border border-zinc-800 rounded-2xl p-6 flex flex-col items-start gap-3 hover:border-orange-500 hover:-translate-y-1 transition-all duration-300 cursor-pointer">
            <div className="bg-orange-500/20 text-orange-500 w-12 h-12 rounded-xl flex items-center justify-center">
              <i className={`fa-solid ${cat.icon} text-xl`}></i>
            </div>
            <h3 className="text-white font-bold text-lg">{cat.name}</h3>
            <p className="text-zinc-500 text-sm">{cat.count} مقالة</p>
          </div>
        ))}
      </div>
    </section>
  );
}