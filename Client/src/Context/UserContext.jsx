// import { createContext, useState, useEffect } from "react";
// import axios from "axios";

// export const UserContext = createContext();

// export const UserProvider = ({ children }) => {
//   const [user, setUser] = useState(null);

//   // Fetch user data if a token exists
//   useEffect(() => {
//     const fetchUser = async () => {
//       const token = localStorage.getItem("access_token");
//       if (!token) return;

//       try {
//         const response = await axios.post(
//           "http://localhost:8000/user/profileview",
//           {},
//           { headers: { Authorization: `Bearer ${token}` } }
//         );
//         if (response.data.status) {
//           setUser(response.data.data);
//         }
//       } catch (error) {
//         console.error("Error fetching user:", error);
//         setUser(null);
//       }
//     };

//     fetchUser();
//   }, []);

//   return (
//     <UserContext.Provider value={{ user, setUser }}>
//       {children}
//     </UserContext.Provider>
//   );
// };


import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(localStorage.getItem("role") || "");

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) return;

    const fetchUser = async () => {
      try {
        const response = await axios.post(
          "http://localhost:8000/user/profileview",
          {},
          { headers: { Authorization: `Bearer ${token}` } }
        );

        if (response.data.status) {
          setUser(response.data.data);
          setRole(response.data.data.role); // Ensure role is updated
        }
      } catch (error) {
        console.error("Error fetching user:", error);
        setUser(null);
        setRole(""); // Reset role if there's an error
      }
    };

    fetchUser();
  }, []);

  return (
    <UserContext.Provider value={{ user, setUser, role, setRole }}>
      {children}
    </UserContext.Provider>
  );
};
