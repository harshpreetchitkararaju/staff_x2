import React, { createContext, useEffect, useState } from "react";
import { db } from "./firebase";
import { collection, doc, setDoc } from "firebase/firestore";
import stafflist from "./stafflist";

const StaffContext = createContext();

function StaffProvider({ children }) {
  const [staffData, setStaffData] = useState([]);

  useEffect(() => {
    const storeAndFetchStaff = async () => {
      const staffCollection = collection(db, "staff");
      const newStaffData = [];

      for (let i = 0; i < stafflist.length; i++) {
        const staff = stafflist[i];
        const uniqueId = `staff_${Date.now()}_${i}`; 
        const docRef = doc(db, "staff", uniqueId);

        await setDoc(docRef, {
          name: staff.name,
          position: staff.position,
          image: staff.image,
          createdAt: new Date(),
        });

        newStaffData.push({ id: uniqueId, ...staff });
      }

      setStaffData(newStaffData);
    };

    storeAndFetchStaff();
  }, []);

  return (
    <StaffContext.Provider value={{ staffData }}>
      {children}
    </StaffContext.Provider>
  );
}

export { StaffContext, StaffProvider };
