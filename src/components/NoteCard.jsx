export default function NoteCard({ note, updateNote, onEdit, archivePage }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition">
      <div className="flex justify-between">
        <h2 className="font-semibold text-lg">{note.title}</h2>
        <button onClick={()=>updateNote(note.id,{ pinned:!note.pinned })}>📌</button>
      </div>
      <p className="text-gray-700 mt-2">{note.content}</p>
      <div className="mt-2 text-xs text-blue-600">
        {note.tags.map((t,i)=><span key={i} className="mr-2">#{t}</span>)}
      </div>
      <div className="flex gap-2 mt-4 text-sm">
        {!archivePage && <button onClick={()=>updateNote(note.id,{ archived:true })} className="btn">Archive</button>}
        {archivePage && <button onClick={()=>updateNote(note.id,{ archived:false })} className="btn">Unarchive</button>}
        <button onClick={()=>updateNote(note.id,{ trashed:true })} className="btn text-red-600">Trash</button>
        <button onClick={()=>onEdit(note)} className="btn">Edit</button>
      </div>
    </div>
  );
}
