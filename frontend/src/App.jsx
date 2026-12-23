
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {

  const [notes, setNotes] = useState([]);

  const API_URL = 'https://day-6-note-app.onrender.com/notes';

  // GET NOTES
  useEffect(() => {
    axios.get(API_URL)
      .then((res) => {
        setNotes(res.data.notes);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  // CREATE NOTE
  function handleSubmit(e) {
    e.preventDefault();

    const { title, description } = e.target.elements;

    axios.post(API_URL, {
      title: title.value,
      description: description.value
    })
      .then((res) => {
        setNotes(prev => [...prev, res.data.note]);
        e.target.reset();
      })
      .catch((err) => {
        console.log(err);
      });
  }

  // DELETE NOTE
  function deleteNote(id) {
    axios.delete(`${API_URL}/${id}`)
      .then(() => {
        setNotes(prev => prev.filter(note => note._id !== id));
      })
      .catch((err) => {
        console.log(err);
      });
  }

  return (
    <div className="notes-container">

      <h1>My Notes App</h1>

      <form onSubmit={handleSubmit} className="input-section">

        <input
          type="text"
          name="title"
          placeholder="Enter title"
          required
        />

        <input
          type="text"
          name="description"
          placeholder="Enter description"
          required
        />

        <button type="submit">Create Note</button>

      </form>

      <div className="notes-list">

        {notes.map((note) => (
          <div className="note-card" key={note._id}>

            <h2>{note.title}</h2>

            <p>{note.description}</p>

            <button onClick={() => deleteNote(note._id)}>
              Delete
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default App;


