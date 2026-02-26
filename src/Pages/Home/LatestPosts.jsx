import { NavLink } from "react-router-dom";

export default function LatestPosts({ posts }) {
  return (
    <section className="px-10 py-20">
      <div className="flex items-start justify-between mb-10">
        <div>
          <div className="flex justify-start mb-2">
            <div className="flex items-center gap-2 bg-[#1e1a10] border border-orange-800 text-orange-400 px-3 py-1 rounded-full text-xs">
              <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
              الأحدث
            </div>
          </div>
          <h2 className="text-white text-5xl font-bold">أحدث المقالات</h2>
          <p className="text-zinc-500 mt-2">محتوى جديد طازج من المطبعة</p>
        </div>
        <NavLink to="/blog" className="text-orange-500 flex items-center gap-2 text-sm hover:gap-4 transition-all duration-300">
          <i className="fa-solid fa-arrow-left"></i>
          عرض جميع المقالات
        </NavLink>
        
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {posts.map((item, index) => (
          <div key={index} className="group bg-[#111] rounded-2xl overflow-hidden border border-zinc-800 hover:border-orange-500 hover:-translate-y-2 transition-all duration-500">
            <div className="relative overflow-hidden">
              <img src={item.image} alt={item.title} className="w-full h-56 object-cover group-hover:scale-110 transition-all duration-700 ease-in-out" />
              <span className="absolute top-3 right-3 bg-black/60 text-white text-xs px-3 py-1 rounded-full">{item.category}</span>
            </div>
            <div className="p-5">
              <div className="flex items-center justify-start gap-4 text-zinc-500 text-xs mb-3">
                <span>{item.date}</span>
                <span>•</span>
                <span><i className="fa-regular fa-clock ml-1"></i>{item.readTime}</span>
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-5">{item.excerpt}</p>
              <div className="flex items-center justify-between">
                
                <div className="flex items-center gap-2">
                  <div className="text-left">
                    <p className="text-white text-sm font-medium">{item.author.name}</p>
                    <p className="text-zinc-500 text-xs">{item.author.role}</p>
                  </div>
                  <img src={item.author.avatar} alt={item.author.name} className="w-10 h-10 rounded-full object-cover" />
                </div>
                <button className="bg-orange-500 text-white w-9 h-9 rounded-full flex items-center justify-center hover:bg-orange-600 transition-all">
                  <i className="fa-solid fa-chevron-left text-xs"></i>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}