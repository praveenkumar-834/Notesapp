import { useState } from "react";

export default function NoteForm({ notes, setNotes }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");

  const submit = e => {
    e.preventDefault();
    setNotes([{ id: Date.now(), title, content, tags: tags.split(","), pinned:false, archived:false, trashed:false }, ...notes]);
    setTitle(""); setContent(""); setTags("");
  };

  return (
    <form onSubmit={submit} className="bg-white p-4 rounded-xl shadow mb-6">
      <input className="input" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
      <textarea className="input mt-2" placeholder="Take a note..." value={content} onChange={e=>setContent(e.target.value)} />
      <input className="input mt-2" placeholder="tags (comma separated)" value={tags} onChange={e=>setTags(e.target.value)} />
      <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded">Add Note</button>
    </form>
  );
}
