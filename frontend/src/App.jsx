
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {

  const [notes, setNotes] = useState([]);

  // GET API
  useEffect(() => {
    axios.get('https://day-6-note-app.onrender.com/notes')
      .then((res) => {
        setNotes(res.data.note);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  // POST API
  function handleSubmit(e) {
    e.preventDefault();

    const { title, description } = e.target.elements;

    console.log(title.value, description.value);

    axios.post('https://day-6-note-app.onrender.com/notes', {
      title: title.value,
      description: description.value
    })
      .then((res) => {
        console.log(res.data);
        setNotes([...notes,res.data.note])
        e.target.reset()
      })
      .catch((err) => {
        console.log(err);
      });
  }
  function deleteNote(id) {
  axios.delete(`https://day-6-note-app.onrender.com/notes/${id}`)
    .then(() => {
      setNotes(notes.filter(note => note._id !== id));
    });
}

  return (
    <div className="notes-container">

      {/* POST form */}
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

        <button type="submit">Create note</button>

      </form>

      {/* Display notes */}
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



