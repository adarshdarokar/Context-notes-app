import { useContext, useState } from "react";
import NotesForm from "./components/NotesForm";
import NotesCard from "./components/NotesCard";
import { MyNotes } from "./context/MyContext";

const App = () => {
  const { note, toggel, setToggel } = useContext(MyNotes);
  const [editingNote, setEditingNote] = useState(null);

  const handleEditClick = (noteToEdit) => {
    setEditingNote(noteToEdit);
    setToggel(true);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
        <h1 className="text-3xl font-semibold text-gray-800 tracking-wide">Notes</h1>
        <button
          onClick={() => {
            setEditingNote(null);
            setToggel(true);
          }}
          className={`px-5 py-2 rounded-md bg-gray-800 text-white hover:bg-gray-700 transition ${
            toggel ? "hidden" : "block"
          }`}
        >
          Add Note
        </button>
      </header>

      {/* Modal */}
      {toggel && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50 px-4">
          <NotesForm editNote={editingNote} />
          <button
            onClick={() => {
              setToggel(false);
              setEditingNote(null);
            }}
            className="absolute top-5 right-8 text-3xl text-white hover:text-red-500 transition"
          >
            ×
          </button>
        </div>
      )}

      {/* Notes Grid */}
      <main className="p-6 grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        {note.map((item) => (
          <NotesCard val={item} handleEditClick={handleEditClick} key={item.id} />
        ))}
      </main>
    </div>
  );
};

export default App;
