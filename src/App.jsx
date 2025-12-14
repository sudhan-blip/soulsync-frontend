import React, { useState } from "react";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Chat from "./pages/Chat";

export default function App() {
  const [user, setUser] = useState(null);
  const [showSignup, setShowSignup] = useState(false);

  // logout
  function handleLogout() {
    localStorage.removeItem("token");
    setUser(null);
  }

  // If no user → show login/signup
  if (!user) {
    return showSignup ? (
      <Signup onSuccess={setUser} onBack={() => setShowSignup(false)} />
    ) : (
      <Login
        onLoginSuccess={setUser}
        onSignupClick={() => setShowSignup(true)}
      />
    );
  }

  // Logged in → show chat
  return <Chat user={user} onLogout={handleLogout} />;
}
