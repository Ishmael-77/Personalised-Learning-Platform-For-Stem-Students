// src/dashboardUtils.js
import { doc, updateDoc, arrayUnion } from "firebase/firestore";
import { auth, db } from "./firebase";

export const saveQuizResult = async (answers, recommendations) => {
  const user = auth.currentUser;
  if (!user) return;

  const userRef = doc(db, "users", user.uid);
  await updateDoc(userRef, {
    quizzes: arrayUnion({
      timestamp: new Date().toISOString(),
      answers,
      recommendations,
    }),
  });
};
