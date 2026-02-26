import { NavLink } from "react-router-dom";

export default function HeroSection() {
  return (
    <section className="relative flex flex-col items-center justify-center text-center py-52 overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }} />
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-orange-500 opacity-15 rounded-full blur-3xl" />

      <div className="relative z-10 flex items-center gap-2 bg-[#1e1a10] border border-orange-800 text-orange-400 px-4 py-2 rounded-full text-sm mb-8">
        <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
        <span className="w-2 h-2 bg-orange-300 rounded-full"></span>
        مرحباً بك في عدسة
      </div>

      <h1 className="relative z-10 text-7xl font-bold text-white mb-6 leading-tight">
        اكتشف <span className="text-orange-500">فن</span><br />التصوير الفوتوغرافي
      </h1>

      <p className="relative z-10 text-zinc-400 text-xl mb-10">
        انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
      </p>

      <div className="relative z-10 flex items-center gap-4">
        <NavLink to="/blog" className="bg-orange-500 text-white px-8 py-3 rounded-full font-medium hover:bg-orange-600 transition-all flex items-center gap-2">
          <i className="fa-solid fa-arrow-left"></i>
          استكشف المقالات
        </NavLink>
        <NavLink to="/about" className="border border-zinc-600 text-white px-8 py-3 rounded-full font-medium hover:border-orange-500 hover:text-orange-500 transition-all flex items-center gap-2">
          <i className="fa-solid fa-circle-info"></i>
          اعرف المزيد
        </NavLink>
      </div>

      <div className="relative z-10 grid grid-cols-4 gap-4 mt-20">
        {[
          { icon: "fa-pen-nib", value: "6", label: "كاتب" },
          { icon: "fa-folder", value: "4", label: "تصنيفات" },
          { icon: "fa-users", value: "+10ألف", label: "قارئ" },
          { icon: "fa-newspaper", value: "50+", label: "مقالة" },
        ].map((stat, i) => (
          <div key={i} className="bg-[#111] border border-zinc-800 rounded-2xl px-8 py-5 flex flex-col items-center gap-2">
            <i className={`fa-solid ${stat.icon} text-orange-500 text-xl`}></i>
            <span className="text-white font-bold text-2xl">{stat.value}</span>
            <span className="text-zinc-500 text-sm">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}