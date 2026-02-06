import { useState } from "react";
import useNotes from "../hooks/useNotes";
import NoteForm from "../components/NoteForm";
import NoteCard from "../components/NoteCard";
import EditNoteModal from "../components/EditNoteModal";

export default function Home() {
  const { notes, setNotes } = useNotes();
  const [editing, setEditing] = useState(null);

  const updateNote = (id,data)=>setNotes(notes.map(n=>n.id===id?{...n,...data}:n));

  const visible = notes.filter(n=>!n.archived && !n.trashed);
  const pinned = visible.filter(n=>n.pinned);
  const others = visible.filter(n=>!n.pinned);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <NoteForm notes={notes} setNotes={setNotes} />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...pinned,...others].map(n=>
          <NoteCard key={n.id} note={n} updateNote={updateNote} onEdit={setEditing} />
        )}
      </div>
      {editing && <EditNoteModal note={editing} onClose={()=>setEditing(null)} onSave={updateNote} />}
    </div>
  );
}
