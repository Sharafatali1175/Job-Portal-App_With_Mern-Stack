import React, { useState } from "react";
import { Button } from "../ui/button";
import { Search } from "lucide-react";
import { PiBuildingOfficeBold } from "react-icons/pi";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchjobHandler = () => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };

  return (
    <div>
      <div className="text-center">
        <div className="flex flex-col gap-5 my-10 px-4">
          {/* Tagline */}
          <span className="px-4 mx-auto flex justify-center items-center py-2 gap-2 rounded-full bg-gray-200 text-red-600 font-medium text-sm sm:text-base">
            <span className="text-[#614232]">
              <PiBuildingOfficeBold />
            </span>
            Job Portal Website
          </span>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-snug">
            Search Apply & <br className="hidden sm:block" />
            Get Your <span className="text-[#6A38C2]">Dream Job</span>
          </h2>

          {/* Subtext */}
          <p className="text-sm sm:text-base text-gray-600">
            Start your hunt for the best, life-changing career opportunities
            from here in your{" "}
            <br className="hidden sm:block" />
            selected areas conveniently and get hired quickly.
          </p>

          {/* Search Box */}
          <div className="flex w-full sm:w-[80%] md:w-[60%] lg:w-[40%] shadow-lg border border-gray-300 pl-3 rounded-full items-center gap-4 mx-auto">
            <input
              type="text"
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Find Your Dream Job"
              className="outline-none border-none w-full text-sm sm:text-base"
            />
            <Button
              onClick={searchjobHandler}
              className="rounded-r-full px-4 py-2"
            >
              <Search className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
