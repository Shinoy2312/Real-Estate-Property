  // import { BrowserRouter, Routes, Router, Route } from "react-router-dom";
  // import Home from "./pages/Home";
  // import SignIn from "./pages/SignIn";
  // import SignUp from "./pages/SignUp";
  // import AbouT from "./pages/AbouT";
  // import Profile from "./pages/Profile";
  // import Header from "./components/Header";
  // import CreateListing from "./pages/CreateListing";
  // import UpdateListing from "./pages/UpdateListing";
  // import Search from "./pages/Search";
  // import DashBoard from "./components/DashBoard";


  // function App() {
  //   return (
  //     <>
  //       <BrowserRouter>
  //         <Header />
  //         <Routes>
  //           <Route path="/" element={<Home />} />
  //           <Route path="/sign-in" element={<SignIn />} />
  //           <Route path="/sign-up" element={<SignUp />} />
  //           <Route path="/about" element={<AbouT />} />
  //           <Route path="/search" element={<Search />} />
  //           <Route path="/dashboard" element={<DashBoard />} />

  //           <Route path="/profile" element={<Profile />} />
  //           <Route path="/create-listing" element={<CreateListing />} />
  //           <Route path="/update-listing" element={<UpdateListing />} />
  //         </Routes>
        
  //       </BrowserRouter>

      
  //     </>
  //   );
  // }

  // export default App;


 
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import SignIn from "./pages/SignIn";
// import SignUp from "./pages/SignUp";
// import About from "./pages/AbouT";
// import Profile from "./pages/Profile";
// import Header from "./components/Header";
// import CreateListing from "./pages/CreateListing";
// import UpdateListing from "./pages/UpdateListing";
// import Search from "./pages/Search";
// import DashBoard from "./components/DashBoard";
// import HomePage from "./pages/ADMINBOARD/HomePage";
// import { UserContext, UserProvider } from "./Context/UserContext"; // Import UserContext
// import Sidebar from "./pages/Sidebar";
// import Listing from "./pages/Listing";


// import UserPage from "./pages/ADMINBOARD/UserPage";
// import ListPage from "./pages/ADMINBOARD/ListPage";

// function App() {
//   // const role = localStorage.getItem("role");
//   const { role } = UserContext(UserContext);

//   return (
//     <BrowserRouter>
//         <UserProvider>

//       <Header />
//       <div className="flex">
//       {role === "admin" && <Sidebar />}
//           <div className="flex-1 p-6 bg-gray-100 min-h-screen">
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/sign-in" element={<SignIn />} />
//             <Route path="/sign-up" element={<SignUp />} />
//             <Route path="/about" element={<About />} />
//             <Route path="/listing" element={<Listing />} />


//             <Route path="/search" element={<Search />} />
//             <Route path="/dashboard" element={<DashBoard />} />
//             <Route path="/profile" element={<Profile />} />
//             <Route path="/create-listing" element={<CreateListing />} />
//             <Route path="/update-listing" element={<UpdateListing />} />


//             {/* Dynamic Routes for Sidebar */}
//              {/* Dashboard Pages for Admin */}
            
//             <Route path="/dashboard/home" element={<HomePage />} />
//             <Route path="/dashboard/user" element={<UserPage />} />
//             <Route path="/dashboard/lists" element={<ListPage />} />
//           </Routes>
//         </div>
//       </div>
//       </UserProvider>

//     </BrowserRouter>
//   );
// }

// export default App;


import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useContext } from "react";
import { UserContext, UserProvider } from "./Context/UserContext"; // Import UserContext

import Home from "./pages/Home";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Profile from "./pages/Profile";
import Header from "./components/Header";
import CreateListing from "./pages/CreateListing";
import UpdateListing from "./pages/UpdateListing";
import Search from "./pages/Search";
import DashBoard from "./components/DashBoard";
import HomePage from "./pages/ADMINBOARD/HomePage";
import Sidebar from "./pages/Sidebar";
// import Listing from "./pages/Listing";
import UserPage from "./pages/ADMINBOARD/UserPage";
import ListPage from "./pages/ADMINBOARD/ListPage";
import UpdateUser from "./pages/UpdateUser";
import ManageUser from "./pages/Manageuser";
import ListingDetails from "./pages/ListingDetails";
import About from "./pages/AbouT";
import ContactOwner from "./pages/ContactOwner";
import Footer from "./components/Footer";
import Filter from "./pages/Filter";

function App() {
  return (
    <UserProvider> {/* Wrap everything inside UserProvider */}
      <BrowserRouter>
        <Header />

        <MainContent />
        <Footer/>
      </BrowserRouter>
    </UserProvider>
  );
}

function MainContent() {
  const { role } = useContext(UserContext); // Use useContext correctly

  return (
    <div className="flex">
      {role === "admin" && <Sidebar />}
      <div className="flex-1 p-6 bg-gray-100 min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/listing/:id" element={<ListingDetails />} />
          <Route path="/contact" element={<ContactOwner />} />


          <Route path="/sign-in" element={<SignIn />} />
          <Route path="/sign-up" element={<SignUp />} />
          <Route path="/about" element={<About/>} />
          <Route path="/filter" element={<Filter/>} />
          {/* <Route path="/listing" element={<Listing />} /> */}
          <Route path="/search" element={<Search />} />
          <Route path="/dashboard" element={<DashBoard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/create-listing" element={<CreateListing />} />
          <Route path="/update-listing" element={<UpdateListing />} />
          <Route path="/manage-user" element={<ManageUser />} />
          <Route path="/update-user" element={<UpdateUser />} />
          {/* Admin Dashboard Pages */}
          <Route path="/dashboard/home" element={<HomePage />} />
          <Route path="/dashboard/user" element={<UserPage />} />
          <Route path="/dashboard/lists" element={<ListPage />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
