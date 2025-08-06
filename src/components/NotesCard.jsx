import { useContext } from "react";
import { MyNotes } from "../context/MyContext";

const NotesCard = ({ val, handleEditClick }) => {
  const { deleteNote } = useContext(MyNotes);

  return (
    <div className="bg-white border border-gray-200 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
      <h1 className="text-xl font-bold text-gray-800 mb-2">{val.title}</h1>
      <p className="text-gray-600 mb-4">{val.description}</p>
      <div className="flex justify-between ">
        <button
          onClick={() => deleteNote(val.id)}
          className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-semibold"
        >
          Delete
        </button>
        <button
          onClick={() => handleEditClick(val)}
          className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold"
        >
          Update
        </button>
      </div>
    </div>
  );
};

export default NotesCard;
