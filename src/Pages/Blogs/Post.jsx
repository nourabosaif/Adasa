import React from "react";
import data from "../../Services/Response";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendar, faChevronLeft } from "@fortawesome/free-solid-svg-icons";
import { faClock } from "@fortawesome/free-solid-svg-icons";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";

export default function Post({ isGrid,posts,posts2 }) {
  
  return (
    <>
      {posts.map((item, index) => (

         isGrid ? (
          // Grid card - your existing card code
          <div className="group bg-[#111111] rounded-2xl overflow-hidden border border-zinc-800 hover:border-orange-500 hover:-translate-y-2 transition-all duration-500 ease-in-out" key={index}>
            {<div
          className="bg-red rounded-2xl overflow-hidden border border-zinc-800 hover:border-orange-500  hover:-translate-y-2 hover:transition-all hover:duration-700 hover:cursor-pointer ease-in-out"
          key={index}
        >
          {/* Image */}
          <div className="relative w-full h-56 object-cover overflow-hidden hover:scale-110 hover:transition-all hover:duration-700 hover:overflow-hidden ease-in-out">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-60 object-cover"
            />
            <span className="absolute top-3 right-3 bg-black/60 text-white text-xs px-3 py-1 rounded-full">
              {item.category}
            </span>
          </div>

          {/* Content */}
          <div className="p-5">
            {/* Meta */}
            <div className="flex items-center justify-start gap-4 text-zinc-500 text-xs mb-3">
              <span>{item.date}</span>
              <span>•</span>
              <span>
                <i className="fa-regular fa-clock ml-1"></i>
                {item.readTime}
              </span>
            </div>

            {/* Title */}
            <h2 className="text-white font-bold text-xl text-right mb-2 leading-relaxed">
              {item.title}
            </h2>

            {/* Description */}
            <p className="text-zinc-400 text-md text-right leading-relaxed mb-5">
              {item.excerpt}
            </p>

            {/* Footer */}
            <div className="flex items-center justify-between">
             

              {/* Author */}
              <div className="flex items-center gap-2">
                <div className="text-right">
                  <p className="text-white text-lg font-medium">
                    {item.author.name}
                  </p>
                  <p className="text-zinc-500 text-md">{item.author.role}</p>
                </div>
                <img
                  src={item.author.avatar}
                  alt={item.author.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
              </div>
               {/* Arrow button */}
              <button className="bg-orange-500 text-white w-9 h-9 rounded-full flex items-center justify-center hover:bg-orange-600 transition-all">
                <FontAwesomeIcon icon={faChevronLeft} />
              </button>
            </div>
          </div>
        </div>
            }
          </div>
        ) : (
          // List card
          <div className="group flex bg-[#111111] rounded-2xl overflow-hidden border border-zinc-800 hover:border-orange-500 transition-all duration-500 ease-in-out w-full" key={index}>
             {/* Image */}
            <div className="relative overflow-hidden w-80 shrink-0">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700 ease-in-out" />
            </div>
            {/* Content */}
            <div className="flex flex-col justify-between p-8 flex-1 text-right">
              
              {/* Meta */}
              <div className="flex items-center justify-start gap-4 text-zinc-500 text-sm mb-3">
                <span>{item.date}</span>
                <span>•</span>
                <span><FontAwesomeIcon icoon={faCalendar}/></span>
                <span>{item.readTime}</span>
                <span>•</span>
                <span><FontAwesomeIcon icon={faClock}/></span>
                <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-md">{item.category}</span>
              </div>

              {/* Title */}
              <h2 className="text-white font-bold text-3xl mb-3">{item.title}</h2>

              {/* Description */}
              <p className="text-zinc-400 text-md leading-relaxed mb-6">{item.excerpt}</p>

              {/* Footer */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="text-right">
                    <p className="text-white text-md font-medium">{item.author.name}</p>
                    <p className="text-zinc-500 text-sm">{item.author.role}</p>
                  </div>
                  <img src={item.author.avatar} alt={item.author.name} className="w-10 h-10 rounded-full object-cover" />
                </div>
                <a href="#" className="text-orange-500 flex items-center gap-2 text-md hover:gap-4 transition-all duration-300">
                 <FontAwesomeIcon icon={faArrowLeft}/>
                  اقرأ المقال
                </a>
                
              </div>
            </div>

           

          </div>
        )
      ))}
    </>
  );
}
