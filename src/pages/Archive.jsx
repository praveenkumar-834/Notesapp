import useNotes from "../hooks/useNotes";
import NoteCard from "../components/NoteCard";

export default function Archive() {
  const { notes, setNotes } = useNotes();
  const archived = notes.filter(n=>n.archived && !n.trashed);

  const updateNote = (id,data)=>setNotes(notes.map(n=>n.id===id?{...n,...data}:n));

  return (
    <div className="p-6 bg-gray-100 min-h-screen grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {archived.map(n=>
        <NoteCard key={n.id} note={n} archivePage updateNote={updateNote} />
      )}
    </div>
  );
}
