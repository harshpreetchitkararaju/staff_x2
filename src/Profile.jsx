import React from "react";
import { getAuth } from "firebase/auth";

function Profile() {
  const auth = getAuth();
  const user = auth.currentUser;

  return (
    <div>
      <h1>My Profile</h1>
      {user ? (
        <div>
          <p><strong>Name:</strong> {user.displayName || "No name available"}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>UID:</strong> {user.uid}</p>
        </div>
      ) : (
        <p>No user is logged in.</p>
      )}
    </div>
  );
}

export default Profile; 
