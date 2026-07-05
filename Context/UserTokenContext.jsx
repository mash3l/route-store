import { createContext, useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";

// التعديل هنا: غيرنا null وخليناها أقواس فاضية {} عشان مايعملش كراش
export let UserTokenContext = createContext({}); 

export default function UserTokenProvider({ children }) {
  let [userToken, setUserToken] = useState(null);
  let [userId, setUserId] = useState(null);

  useEffect(() => {
    let token = localStorage.getItem("userToken");
    if (token) {
      try {
        let decoded = jwtDecode(token);
        setUserToken(token);
        setUserId(decoded._id);
      } catch {
        localStorage.removeItem("userToken");
        setUserToken(null);
      }
    }
  }, []);

  return (
    <UserTokenContext.Provider value={{ userToken, setUserToken, userId, setUserId }}>
      {children}
    </UserTokenContext.Provider>
  );
}