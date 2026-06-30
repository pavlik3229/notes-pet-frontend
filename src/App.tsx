import './App.css';
import {MainLayout} from "./components/MainLayout.tsx";
import {useEffect, useState} from "react";
import {fetchNotes} from "./api/notes_list.ts";

function App() {
  const [notes, setNotes] = useState([])

  useEffect(() => {
    async function loadData() {
      try {
        const data = await fetchNotes(20, 0);

        setNotes(data.notes);
      } catch (error) {
        console.error("Error in notes fetch:", error);
      }
    }

    loadData();
  }, []);

  return (
      <MainLayout notes={notes}></MainLayout>
  );
}

export default App
