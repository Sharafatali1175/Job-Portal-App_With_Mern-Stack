import React, { useState } from "react";
import Navbar from "./Navbar";
import { Avatar, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { Contact, Mail, Pen } from "lucide-react";
import { Badge } from "../ui/badge";
import AppliedJob from "./AppliedJob";
import EditProfileModal from "./EditProfileModal";
import { useSelector } from "react-redux";
import useGetAppliedJobs from "@/hooks/useGetAllAppliedJobs";

const isResume = true;

const Profile = () => {
  useGetAppliedJobs();
  const [open, setOpen] = useState(false);
  const { user } = useSelector((store) => store.auth);

  return (
    <div>
      <Navbar />

      <div className="max-w-4xl mx-auto bg-white border border-gray-200 rounded-2xl my-5 p-4 sm:p-8 shadow shadow-gray-400 hover:shadow-yellow-400">
        {/* Profile Header */}
        <div className="flex flex-col sm:flex-row justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-5">
            <Avatar className="cursor-pointer h-20 w-20 sm:h-24 sm:w-24">
              <AvatarImage src={user?.profile?.profilePhoto} alt="@shadcn" />
            </Avatar>
            <div className="text-center sm:text-left">
              <h1 className="font-medium text-lg sm:text-xl">{user?.fullname}</h1>
              <p className="text-sm sm:text-base">{user?.profile?.bio}</p>
            </div>
          </div>
          <div className="flex justify-center sm:justify-end">
            <Button
              onClick={() => setOpen(true)}
              variant="outline"
              className="w-full sm:w-auto"
            >
              <Pen className="h-2 w-2 sm:mr-2" />{" "}
              <span className="hidden sm:inline"></span>
            </Button>
          </div>
        </div>

        {/* Contact Info */}
        <div className="my-5 space-y-2">
          <div className="flex items-center gap-2 text-sm sm:text-base break-all">
            <Mail className="h-4 w-4" />
            <a href={`mailto:${user?.email}`}>{user?.email}</a>
          </div>
          <div className="flex items-center gap-2 text-sm sm:text-base break-all">
            <Contact className="h-4 w-4" />
            <a href={`tel:${user?.phoneNumber}`}>{user?.phoneNumber}</a>
          </div>
        </div>

        {/* Skills */}
        <div className="my-5">
          <h1 className="font-semibold">Skills</h1>
          <div className="flex flex-wrap gap-2 mt-2">
            {user?.profile?.skills.length !== 0 ? (
              user?.profile?.skills.map((item, index) => (
                <Badge key={index}>{item}</Badge>
              ))
            ) : (
              <span>NA</span>
            )}
          </div>
        </div>

        {/* Resume */}
        <div>
          <label className="text-md font-bold">Resume</label>
          <div className="mt-2 text-sm sm:text-base break-all">
            {isResume ? (
              <a
                target="_blank"
                href={user?.profile?.resume}
                className="text-blue-600 hover:underline cursor-pointer"
              >
                Download {user?.profile?.resumeOriginalName}
              </a>
            ) : (
              <span>No Resume Found</span>
            )}
          </div>
        </div>
      </div>

      {/* Applied Jobs */}
      <div className="max-w-4xl mx-auto bg-white rounded-2xl p-4 sm:p-6">
        <h1 className="text-base sm:text-lg my-3 sm:my-5 font-bold">
          Applied Jobs
        </h1>
        <AppliedJob />
      </div>

      {/* Edit Profile Modal */}
      <EditProfileModal open={open} setOpen={setOpen} />
    </div>
  );
};

export default Profile;
