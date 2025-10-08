import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../Header";
import CardList from "../Cardlist";
import { getAuth } from "firebase/auth";

function Homepage() {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const auth = getAuth();
  const user = auth.currentUser;

  const goToProfile = () => {
    navigate("/profile"); 
  };

  return (
    <div>
      <Header header="Staff List" onSearch={setSearchTerm} />
      <CardList staffsearch={searchTerm} />

     
      {user && (
        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <button
            onClick={goToProfile}
            style={{
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              padding: "10px 20px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            View My Profile
          </button>
        </div>
      )}
    </div>
  );
}

export default Homepage;
