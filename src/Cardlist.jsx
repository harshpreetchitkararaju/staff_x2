import React, { useContext } from "react";
import Card from "./Card";
import "./Cardlist.css";
import { StaffContext } from "./Staff_context"; 

function CardList({ staffsearch }) {
  const { staffData } = useContext(StaffContext); 
  const search = (staffsearch || "").toLowerCase();

  const filteredStaff = staffData.filter(
    staff =>
      staff.name.toLowerCase().includes(search) ||
      staff.position.toLowerCase().includes(search)
  );

  return (
    <div className="card-list">
      {filteredStaff.map(staff => (
        <Card
          key={staff.id}
          image={staff.image}
          name={staff.name}
          
        />
      ))}
    </div>
  );
}

export default CardList;
