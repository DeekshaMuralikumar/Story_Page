import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "./Firebase";
import { saveUserToDB } from "./UserService";

export const googleLogin = async (setCurrentUser, setPage) => {
  try {
    const result = await signInWithPopup(auth, provider);
    await saveUserToDB(result.user);
    setCurrentUser(result.user);
    setPage("story");
  } catch (err) {
    alert(err.message);
  }
};
