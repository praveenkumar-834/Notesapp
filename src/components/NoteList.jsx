import NoteCard from "./NoteCard";

export default function NoteList({ notes, updateNote }) {
  return (
    <div className="grid md:grid-cols-3 gap-4">
      {notes.map(note => (
        <NoteCard key={note.id} note={note} updateNote={updateNote} />
      ))}
    </div>
  );
}
