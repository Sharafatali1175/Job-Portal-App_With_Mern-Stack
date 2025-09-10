import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import Navbar from "./Navbar";
import Header from "./Header";
import Categories from "./Categories";
import LatestJobs from "./LatestJobs";
import Footer from "./Footer";
import useGetAllJobs from "@/hooks/useGetAllJobs";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const { loading, error } = useGetAllJobs(); // Trigger data fetch
  const jobs = useSelector((state) => state.jobs.allJobs); // Access Redux state

  console.log("Jobs in Component:", { loading, error, jobs });
  const { user } = useSelector((store) => store.auth);
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.role === "Recruiter") {
      navigate("/admin/companies");
    }
  }, []);

  return (
    <div className="w-full">
      <Navbar />

      <div className="container mx-auto px-4">
        <Header />
        <Categories />

        {loading && <p className="text-center my-4">Loading jobs...</p>}
        {error && <p className="text-center text-red-500 my-4">Error: {error}</p>}
        {!loading && !error && <LatestJobs jobs={jobs} />}
      </div>
      
      <Footer />
    </div>
  );
};

export default Home;
