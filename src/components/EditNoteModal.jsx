import { useState } from "react";

export default function EditNoteModal({ note, onClose, onSave }) {
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [tags, setTags] = useState(note.tags.join(","));

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl w-96">
        <h2 className="font-bold mb-4">Edit Note</h2>
        <input className="input" value={title} onChange={e=>setTitle(e.target.value)} />
        <textarea className="input mt-2" value={content} onChange={e=>setContent(e.target.value)} />
        <input className="input mt-2" value={tags} onChange={e=>setTags(e.target.value)} />
        <div className="flex justify-end gap-2 mt-4">
          <button className="btn" onClick={onClose}>Cancel</button>
          <button className="bg-green-600 text-white px-4 py-2 rounded" onClick={()=>{onSave(note.id,{title,content,tags:tags.split(",")});onClose();}}>Save</button>
        </div>
      </div>
    </div>
  );
}
