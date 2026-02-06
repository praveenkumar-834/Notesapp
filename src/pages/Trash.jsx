import useNotes from "../hooks/useNotes";

export default function Trash() {
  const { notes, setNotes } = useNotes();
  const trashed = notes.filter(n=>n.trashed);

  const restore = id=>setNotes(notes.map(n=>n.id===id?{...n,trashed:false,archived:false}:n));
  const remove = id=>setNotes(notes.filter(n=>n.id!==id));

  return (
    <div className="p-6 bg-gray-100 min-h-screen grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {trashed.map(n=>(
        <div key={n.id} className="bg-white p-4 rounded-xl shadow">
          <h2 className="font-semibold">{n.title}</h2>
          <p className="text-gray-700">{n.content}</p>
          <div className="flex gap-2 mt-4">
            <button onClick={()=>restore(n.id)} className="btn">Restore</button>
            <button onClick={()=>remove(n.id)} className="btn text-red-600">Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
