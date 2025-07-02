

// usersList.js
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../Pages/Auth/Auth"; // المسار حسب مكان ملف firebase.js

async function getAllUsers() {
  const usersCollection = collection(db, "users");
  const usersSnapshot = await getDocs(usersCollection);
  const usersList = usersSnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
  return usersList;
}

export default getAllUsers;




