import { useEffect, useState } from "react";

export default function useNotes() {
  const [notes, setNotes] = useState(() =>
    JSON.parse(localStorage.getItem("notes")) || []
  );

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  return { notes, setNotes };
}
