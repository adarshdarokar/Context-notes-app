import { useState, useContext, useEffect } from "react";
import { MyNotes } from "../context/MyContext";

const NotesForm = ({ editNote = null }) => {
  const [notesData, setNotesData] = useState({ title: "", description: "" });
  const { addNote, updateNote, setToggel } = useContext(MyNotes);

  useEffect(() => {
    if (editNote) {
      setNotesData({
        title: editNote.title,
        description: editNote.description,
      });
    }
  }, [editNote]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editNote) {
      updateNote(editNote.id, notesData);
    } else {
      addNote(notesData);
    }
    setNotesData({ title: "", description: "" });
    setToggel(false);
  };

  return (
    <div className="w-full max-w-md bg-white rounded-lg shadow-xl p-8 relative">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6 border-b pb-2">
        {editNote ? "Edit Note" : "Add Note"}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-5">
        <input
          type="text"
          required
          placeholder="Title"
          value={notesData.title}
          onChange={(e) => setNotesData({ ...notesData, title: e.target.value })}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-700"
        />
        <textarea
          rows="4"
          required
          placeholder="Description"
          value={notesData.description}
          onChange={(e) => setNotesData({ ...notesData, description: e.target.value })}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-700 resize-none"
        ></textarea>
        <button
          type="submit"
          className="w-full py-2 bg-gray-600 text-white font-medium rounded-md hover:bg-gray-700 transition"
        >
          {editNote ? "Update Note" : "Add Note"}
        </button>
      </form>
    </div>
  );
};

export default NotesForm;
