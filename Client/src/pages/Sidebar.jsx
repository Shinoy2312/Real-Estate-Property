import React, { useState } from "react";
import { Link } from "react-router-dom";
import { X, Menu, Home, User, List } from "lucide-react";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex">
      {/* Sidebar Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 p-3 bg-slate-700 text-white rounded-md shadow-lg hover:bg-gray-800 transition md:hidden"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <div className="fixed inset-y-0 left-0 w-[150px] hover:w-64 bg-slate-800 text-white shadow-xl p-6 z-40 transform transition-all duration-300 ease-in-out overflow-hidden md:relative md:w-[150px] md:hover:w-60 group">
        <nav>
          <ul className="space-y-4">
            <li>
              <Link
                to="/dashboard/home"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-700 transition"
              >
                <Home className="w-5 h-5 text-gray-300 group-hover:w-7 group-hover:h-7 transition-all duration-400" />
                <span className="hidden md:block text-gray-200 text-sm group-hover:text-lg transition-all duration-400">
                  DashBrd
                </span>
              </Link>
            </li>
            <li>
              <Link
                to="/dashboard/user"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-700 transition"
              >
                <User className="w-5 h-5 text-gray-300 group-hover:w-7 group-hover:h-7 transition-all duration-300" />
                <span className="hidden md:block text-gray-200 text-sm group-hover:text-lg transition-all duration-300">
                  Users
                </span>
              </Link>
            </li>
            <li>
              <Link
                to="/dashboard/lists"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-700 transition"
              >
                <List className="w-5 h-5 text-gray-300 group-hover:w-7 group-hover:h-7 transition-all duration-300" />
                <span className="hidden md:block text-gray-200 text-sm group-hover:text-lg transition-all duration-300">
                  Lists
                </span>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}
