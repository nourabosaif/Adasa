import React from "react";
import BlogsHero from "./BlogsHero";
import BlogsTabs from "./BlogsTabs";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import { faGrip } from "@fortawesome/free-solid-svg-icons";
import Post from "./Post";
import { useState } from "react";
import data from "../../Services/Response";
import { NavLink } from "react-router-dom";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons";
export default function Blog() {
  const [isGrid, setIsGrid] = useState(true);

  const [currentPage, setCurrentPage] = useState(1);

  const postsPerPage = 6;

  const [selectedCategory, setSelectedCategory] = useState("الكل");

  

  const filteredPosts =
    selectedCategory === "جميع المقالات"
      ? data.posts
      : data.posts.filter((post) => post.category === selectedCategory);

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  const currentPosts = filteredPosts.slice(
    (currentPage - 1) * postsPerPage,
    currentPage * postsPerPage,
  );

  return (
    <>
      <BlogsHero />

      <BlogsTabs   
      selectedCategory={selectedCategory} 
  setSelectedCategory={setSelectedCategory}
  setCurrentPage={setCurrentPage}/>


      <div className="container">
        <div className="flex justify-between py-8">
          <h1 className="text-[#666565] text-2xl">
            عرض <span className="text-white bolder-1">28</span> مقالات
          </h1>

          {/* Left - view toggle */}
          <div className="flex items-center gap-2 bg-[#1a1a1a] border border-zinc-700 rounded-xl px-2 py-2">
            <button
              onClick={() => setIsGrid(false)}
              className={`px-2 py-1 rounded-lg transition-all ${!isGrid ? "bg-orange-500 text-white" : "text-zinc-400 hover:text-white"}`}
            >
              <FontAwesomeIcon icon={faBars} />
            </button>
            <button
              onClick={() => setIsGrid(true)}
              className={`px-2 py-1 rounded-lg transition-all ${isGrid ? "bg-orange-500 text-white" : "text-zinc-400 hover:text-white"}`}
            >
              <FontAwesomeIcon icon={faGrip} />
            </button>
          </div>
        </div>
        <div
          className={
            isGrid == true
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-10 py-8"
              : " flex flex-col justify-between p-8 gap-6 flex-1"
          }
        >
          <Post isGrid={isGrid} posts={currentPosts} />
        </div>
      </div>

      <div className="flex flex-col items-center gap-3 py-10">
        <div className="flex items-center gap-3">
          {/* Prev */}
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            className="w-15 h-15 rounded-lg bg-[#161616] border border-zinc-700 text-zinc-400 hover:border-orange-500 hover:text-orange-500 transition-all"
          >
            <FontAwesomeIcon icon={faChevronRight} />
          </button>

          {/* Numbers */}
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`w-15 h-15 rounded-xl bg-[#161616] border transition-all ${currentPage === i + 1 ? "bg-orange-500 text-white border-orange-500" : "border-zinc-700 text-zinc-400 hover:border-orange-500 hover:text-orange-500"}`}
            >
              {i + 1}
            </button>
          ))}

          {/* Next */}
          <button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            className="w-15 h-15 rounded-xl bg-[#161616] border border-zinc-700 text-zinc-400 hover:border-orange-500 hover:text-orange-500 transition-all"
          >
            <FontAwesomeIcon icon={faChevronLeft} />
          </button>
        </div>

        <p className="text-zinc-500 text-sm">
          صفحة {currentPage} من {totalPages}
        </p>
      </div>
    </>
  );
}
