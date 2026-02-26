import React from 'react'

export default function BlogsHero() {
  return (
     <div className="relative flex flex-col items-center justify-center text-center py-40 overflow-hidden bg-[#120F0A]">
      
      {/* Grid background */}
      <div className="absolute inset-0 opacity-8"
        style={{
          backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}
      />

      {/* Orange glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-orange-500 opacity-8 rounded-full blur-3xl" />

      {/* Badge */}
      <div className="relative z-10 flex items-center gap-2 bg-[#1e1a10] border border-orange-800 text-orange-400 px-4 py-2 rounded-full text-lg mb-8">
        <i className="fa-regular fa-newspaper"></i>
        <span>مدونتنا</span>
        <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
      </div>

      {/* Title */}
      <h1 className="relative z-10 text-8xl font-bold text-white mb-4">
        استكشف <span className="text-orange-500">مقالاتنا</span>
      </h1>

      {/* Subtitle */}
      <p className="relative z-10 text-zinc-400 text-2xl">
        اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
      </p>

    </div>
  )
}
