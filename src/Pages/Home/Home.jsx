import React from "react";
import HeroSection from "../../Components/HeroSection";
import FeaturedPosts from "./FeaturedPosts";
import CategoriesSection from "./CategoriesSection";
import LatestPosts from "./LatestPosts";
import Newsletter from "./NewsLetter";
import data from "../../Services/Response";

export default function Home() {
  return (
    <div className="bg-[#0d0d0d] text-right " dir="rtl">
      <HeroSection />
      <div className="container"> <FeaturedPosts posts={data.posts.filter((p) => p.featured)} />
      <CategoriesSection posts={data.posts} />
      <LatestPosts posts={data.posts.slice(0, 3)} />
      <Newsletter authors={data.posts.slice(0, 3).map((p) => p.author)} /></div>
     
    </div>
  );
}
