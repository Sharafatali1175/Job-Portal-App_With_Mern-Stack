import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import { Button } from "../ui/button";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSearchedQuery } from "@/redux/jobSlice";

const categories = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "Mern Developer",
  "Data Scientist",
  "DevOps Engineer",
  "Machine Learning Engineer",
  "Artificial Intelligence Engineer",
  "Cybersecurity Engineer",
  "Product Manager",
  "UX/UI Designer",
  "Graphics Engineer",
  "Graphics Designer",
  "Video Editor",
];

const CategoriesCarousel = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchJobHandler = (query) => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };

  return (
    <div className="my-10">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-blue-600">Categories</h1>
        <p className="text-gray-600">Explore our extensive job market.</p>
      </div>

      <div className="relative w-full max-w-[90%] sm:max-w-[85%] md:max-w-4xl mx-auto my-10">
        <Carousel>
          <CarouselContent className="ml-2 sm:ml-0">
            {categories.map((cat, index) => (
              <CarouselItem
                key={index}
                className="basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/3 p-2"
              >
                <Button
                  onClick={() => searchJobHandler(cat)}
                  variant="outline"
                  className="w-full rounded-full text-sm sm:text-base"
                >
                  {cat}
                </Button>
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious className="absolute -left-6 sm:-left-8 md:-left-10 top-1/2 -translate-y-1/2 z-10" />
          <CarouselNext className="absolute -right-6 sm:-right-8 md:-right-10 top-1/2 -translate-y-1/2 z-10" />
        </Carousel>
      </div>
    </div>
  );
};

export default CategoriesCarousel;
