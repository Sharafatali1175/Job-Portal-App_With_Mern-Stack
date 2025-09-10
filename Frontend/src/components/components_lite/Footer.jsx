import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div>
      {/* Responsive Footer */}
      <div className="text-center p-4 bg-gray-100">
        <p className="text-sm sm:text-base">© 2025 Job Portal. All rights reserved.</p>
        <p className="text-sm sm:text-base mt-1">
          Powered by{" "}
          <a
            href="https://github.com/Sharafatali1175"
            className="text-blue-600 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Sharafat Ali
          </a>
        </p>
        <p className="text-sm sm:text-base mt-2 flex flex-col sm:flex-row gap-2 justify-center">
          <Link
            to="/PrivacyPolicy"
            className="hover:underline text-gray-700"
          >
            Privacy Policy
          </Link>
          <span className="hidden sm:inline">|</span>
          <Link
            to="/TermsofService"
            className="hover:underline text-gray-700"
          >
            Terms of Service
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Footer;
