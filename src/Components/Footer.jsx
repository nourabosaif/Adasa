import { NavLink } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#0d0d0d] border-t border-zinc-800 text-right" dir="rtl">
      
      {/* Main Footer */}
      <div className="container mx-auto px-10 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Logo & Description */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <h2 className="text-white text-2xl font-bold">عدسة</h2>
            <div className="bg-orange-500 text-white w-8 h-8 rounded-lg flex items-center justify-center font-bold">ع</div>
          </div>
          <p className="text-zinc-400 text-sm leading-relaxed">
            مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.
          </p>
          {/* Social Icons */}
          <div className="flex items-center gap-3 mt-2">
            <a href="#" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 hover:bg-orange-500 hover:text-white transition-all">
              <i className="fa-brands fa-youtube"></i>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 hover:bg-orange-500 hover:text-white transition-all">
              <i className="fa-brands fa-linkedin"></i>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 hover:bg-orange-500 hover:text-white transition-all">
              <i className="fa-brands fa-github"></i>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 hover:bg-orange-500 hover:text-white transition-all">
              <i className="fa-brands fa-x-twitter"></i>
            </a>
          </div>
        </div>

        {/* استكشف */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-0.5 bg-orange-500"></div>
            <h3 className="text-white font-bold text-lg">استكشف</h3>
          </div>
          <ul className="flex flex-col gap-3">
            {["الرئيسية", "المدونة", "من نحن"].map((item, i) => (
              <li key={i}>
                <a href="#" className="text-zinc-400 hover:text-orange-500 transition-all text-sm">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* التصنيفات */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-0.5 bg-orange-500"></div>
            <h3 className="text-white font-bold text-lg">التصنيفات</h3>
          </div>
          <ul className="flex flex-col gap-3">
            {["إضاءة", "بورتريه", "مناظر طبيعية", "تقنيات"].map((item, i) => (
              <li key={i}>
                <a href="#" className="text-zinc-400 hover:text-orange-500 transition-all text-sm">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* ابق على اطلاع */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-0.5 bg-orange-500"></div>
            <h3 className="text-white font-bold text-lg">ابق على اطلاع</h3>
          </div>
          <p className="text-zinc-400 text-sm leading-relaxed">
            اشترك للحصول على أحدث المقالات والتحديثات.
          </p>
          <input
            type="email"
            placeholder="أدخل بريدك الإلكتروني"
            className="bg-transparent border border-zinc-700 rounded-xl px-4 py-3 text-white text-sm outline-none placeholder:text-zinc-500 focus:border-orange-500 transition-all text-right"
          />
          <button className="bg-orange-500 text-white py-3 rounded-xl font-medium hover:bg-orange-600 transition-all">
            اشترك
          </button>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-zinc-800 px-10 py-5 flex items-center justify-between">
        <div className="flex items-center gap-4 text-zinc-500 text-sm">
          <a href="#" className="hover:text-orange-500 transition-all">شروط الخدمة</a>
          <a href="#" className="hover:text-orange-500 transition-all">سياسة الخصوصية</a>
        </div>
        <p className="text-zinc-500 text-sm">
          © 2026 عدسة. صنع بكل <span className="text-orange-500">♥</span> جميع الحقوق محفوظة
        </p>
      </div>

    </footer>
  );
}
