import { NavLink } from "react-router-dom";

export default function FeaturedPosts({ posts }) {
  return (
    <section className="px-10 py-20">
      <div className="flex items-end justify-between mb-10">
        <NavLink to="/blog" className="bg-orange-500 text-white px-5 py-2 rounded-full text-sm flex items-center gap-2 hover:bg-orange-600 transition-all">
          <i className="fa-solid fa-chevron-left"></i>
          عرض الكل
        </NavLink>
        <div>
          <div className="flex items-center justify-start gap-2 mb-2">
            <div className="flex items-center gap-2 bg-[#1e1a10] border border-orange-800 text-orange-400 px-3 py-1 rounded-full text-xs">
              <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
              مميز
            </div>
          </div>
          <h2 className="text-white text-5xl font-bold">مقالات مختارة</h2>
          <p className="text-zinc-500 mt-2">محتوى منتقى لبدء رحلة تعلمك</p>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        {posts.map((item, index) => (
          <div key={index} className="group flex bg-[#111] rounded-2xl overflow-hidden border border-zinc-800 hover:border-orange-500 transition-all duration-500">
            <div className="flex flex-col justify-between p-8 flex-1">
              <div className="flex items-center justify-start gap-4 text-zinc-500 text-xs mb-3">
                <span>{item.date}</span>
                <span>•</span>
                <span><i className="fa-regular fa-clock ml-1"></i>{item.readTime}</span>
                <span className="bg-orange-500 text-white px-3 py-1 rounded-full">{item.category}</span>
              </div>
              <h3 className="text-white font-bold text-3xl mb-3">{item.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-6">{item.excerpt}</p>
              <div className="flex items-center justify-between">
                <a href="#" className="text-orange-500 flex items-center gap-2 text-sm hover:gap-4 transition-all duration-300">
                  <i className="fa-solid fa-arrow-right"></i>
                  اقرأ المقال
                </a>
                <div className="flex items-center gap-2">
                  <div className="text-left">
                    <p className="text-white text-sm font-medium">{item.author.name}</p>
                    <p className="text-zinc-500 text-xs">{item.date}</p>
                  </div>
                  <img src={item.author.avatar} alt={item.author.name} className="w-10 h-10 rounded-full object-cover" />
                </div>
              </div>
            </div>
            <div className="relative overflow-hidden w-96 shrink-0">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700 ease-in-out" />
              <span className="absolute top-3 right-3 bg-orange-500 text-white text-xs px-3 py-1 rounded-full flex items-center gap-1">
                <i className="fa-solid fa-star text-xs"></i> مميز
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}