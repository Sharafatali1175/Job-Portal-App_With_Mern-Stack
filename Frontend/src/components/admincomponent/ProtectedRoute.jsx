import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const { user } = useSelector((store) => store.auth);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== "Recruiter") {
      navigate("/");
    }
  }, [user, navigate]);

  if (!user || user.role !== "Recruiter") {
    return (
      <div className="flex items-center justify-center min-h-screen px-4">
        <p className="text-center text-gray-600 text-sm sm:text-base md:text-lg">
          Redirecting...
        </p>
      </div>
    );
  }

  return <>{children}</>;
};

export default ProtectedRoute;
