import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "./Firebase";

export const saveUserToDB = async (user) => {
  const ref = doc(db, "users", user.uid);
  const snap = await getDoc(ref);

  if (!snap.exists()) {
    await setDoc(ref, {
      uid: user.uid,
      name: user.displayName || "",
      email: user.email,
      stories: [],
      createdAt: new Date()
    });
  }
};
