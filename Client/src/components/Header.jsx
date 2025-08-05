import React, { useState, useRef, useContext } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserCircle, faSignInAlt, faBars, faTimes } from "@fortawesome/free-solid-svg-icons";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../Context/UserContext";
import { MdRealEstateAgent } from "react-icons/md";

function Header() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const { user, setUser } = useContext(UserContext);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("role");
    localStorage.removeItem("userId");

    setUser(null);
    navigate("/sign-in");
  };

  return (
    <header className="bg-slate-200 shadow-md py-4">
      <div className="flex justify-between items-center max-w-6xl mx-auto px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <MdRealEstateAgent className="text-blue-900 text-3xl" />
          <h1 className="font-bold text-lg sm:text-xl flex flex-wrap">
            <span className="text-slate-600">Star</span>
            <span className="text-slate-800">Estate</span>
          </h1>
        </Link>

        {/* Hamburger Icon for Mobile */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="sm:hidden text-slate-800 text-2xl focus:outline-none"
        >
          {menuOpen ? <FontAwesomeIcon icon={faTimes} /> : <FontAwesomeIcon icon={faBars} />}
        </button>

        {/* Navigation Menu */}
        <ul
          className={`sm:flex sm:gap-6 items-center text-slate-700 font-medium absolute sm:relative top-16 sm:top-0 left-0 w-full sm:w-auto bg-slate-200 sm:bg-transparent shadow-md sm:shadow-none p-6 sm:p-0 ${
            menuOpen ? "block" : "hidden"
          }`}
        >
          <Link to="/" className="block sm:inline hover:underline">
            <li>Home</li>
          </Link>
          <Link to="/about" className="block sm:inline hover:underline">
            <li>About</li>
          </Link>
          <Link to="/filter" className="block sm:inline hover:underline">
            <li>Filter</li>
          </Link>

          {user ? (
            <div className="relative block sm:inline" ref={dropdownRef}>
              <div
                className="flex items-center gap-2 cursor-pointer"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              >
                {user.image ? (
                  <img
                    src={user.image}
                    alt="Profile"
                    className="h-10 w-10 rounded-full object-cover border"
                  />
                ) : (
                  <FontAwesomeIcon icon={faUserCircle} size="2x" className="text-gray-900 h-10 w-10" />
                )}
              </div>

              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-lg p-2">
                  <p className="px-4 py-2 text-sm text-gray-700">{user.user_name}</p>
                  <hr />
                  <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    View Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                  >
                    Log Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/sign-in" className="flex items-center gap-1 hover:underline">
              <FontAwesomeIcon icon={faSignInAlt} className="text-lg" />
              <span>Sign In</span>
            </Link>
          )}
        </ul>
      </div>
    </header>
  );
}

export default Header;
