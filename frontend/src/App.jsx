
import { useEffect, useState } from "react";
import Login from "./Login";
import Register from "./Register";

const API = "https://notespace-rlwl.onrender.com/api";

function App() {
  const [page, setPage] = useState("login");
  const [userEmail, setUserEmail] = useState("");

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [notes, setNotes] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [activeSection, setActiveSection] = useState("overview");

  async function fetchNotes() {
    try {
      const response = await fetch(`${API}/notes`, {
        credentials: "include"
      });

      if (!response.ok) throw new Error("Failed to load notes");

      const data = await response.json();
      setNotes(data);
    } catch (error) {
      console.error(error);
      alert("Could not load notes");
    }
  }

  useEffect(() => {
    if (page === "dashboard") {
      fetchNotes();
    }
  }, [page]);

  async function saveNote() {
    if (!title.trim() || !content.trim()) {
      alert("Enter title and content");
      return;
    }

    try {
      const response = await fetch(
        editingId
          ? `${API}/notes/${editingId}`
          : `${API}/notes`,
        {
          method: editingId ? "PUT" : "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ title, content })
        }
      );

      if (!response.ok) throw new Error("Save failed");

      setTitle("");
      setContent("");
      setEditingId(null);

      await fetchNotes();
      setActiveSection("notes");
      alert("Note saved successfully!");
    } catch (error) {
      console.error(error);
      alert("Could not save note");
    }
  }

  function editNote(note) {
    setTitle(note.title);
    setContent(note.content);
    setEditingId(note.id);
    setActiveSection("create");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function deleteNote(id) {
    if (!window.confirm("Delete this note?")) return;

    try {
      const response = await fetch(`${API}/notes/${id}`, {
        method: "DELETE",
        credentials: "include"
      });

      if (!response.ok) throw new Error("Delete failed");

      await fetchNotes();
    } catch (error) {
      console.error(error);
      alert("Could not delete note");
    }
  }

  function cancelEdit() {
    setTitle("");
    setContent("");
    setEditingId(null);
  }

  function openCreate() {
    cancelEdit();
    setActiveSection("create");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function logout() {
    try {
      await fetch(`${API}/auth/logout`, {
        method: "POST",
        credentials: "include"
      });
    } catch (error) {
      console.error(error);
    }

    setPage("login");
    setUserEmail("");
    setNotes([]);
    cancelEdit();
  }

  if (page === "login") {
    return (
      <Login
        onLogin={(email) => {
          setUserEmail(email);
          setPage("dashboard");
        }}
        onSwitchToRegister={() => setPage("register")}
      />
    );
  }

  if (page === "register") {
    return (
      <Register onSwitchToLogin={() => setPage("login")} />
    );
  }

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(search.toLowerCase()) ||
    note.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app-shell">

      {/* SIDEBAR */}

      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="sidebar-logo">N</div>
          <div>
            <h2>NoteSpace</h2>
            <span>YOUR LEARNING SPACE</span>
          </div>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="sidebar-nav">
          <button
            className={activeSection === "overview" ? "nav-item active" : "nav-item"}
            onClick={() => {
              setActiveSection("overview");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <span>⌂</span> Overview
          </button>

          <button
            className={activeSection === "notes" ? "nav-item active" : "nav-item"}
            onClick={() => {
              setActiveSection("notes");
              document.getElementById("notes-section")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <span>▤</span> My Notes
            <small>{notes.length}</small>
          </button>

          <button
            className={activeSection === "create" ? "nav-item active" : "nav-item"}
            onClick={openCreate}
          >
            <span>＋</span> Create Note
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-tip">
            <span className="tip-icon">✦</span>
            <h3>Keep learning.</h3>
            <p>Small notes today. Big ideas tomorrow.</p>
          </div>

          <div className="sidebar-profile">
            <div className="profile-avatar">
              {userEmail.charAt(0).toUpperCase()}
            </div>
            <div className="profile-details">
              <strong>My Account</strong>
              <span>Student workspace</span>
            </div>
            <button className="profile-logout" onClick={logout} title="Logout">
              ↗
            </button>
          </div>
        </div>
      </aside>

      {/* MAIN AREA */}

      <div className="dashboard-content">

        <header className="topbar">
          <div className="topbar-breadcrumb">
            <span>Workspace</span>
            <span>/</span>
            <strong>
              {activeSection === "create"
                ? "Create Note"
                : activeSection === "notes"
                ? "My Notes"
                : "Overview"}
            </strong>
          </div>

          <div className="topbar-right">
            <div className="topbar-search">
              <span>⌕</span>
              <input
                placeholder="Search your notes..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              <kbd>Search</kbd>
            </div>

            <div className="topbar-user">
              {userEmail.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <main className="dashboard-main">

          {/* WELCOME BANNER */}

          <section className="welcome-banner" id="overview">
            <div className="welcome-copy">
              <span className="welcome-tag">✦ YOUR PERSONAL WORKSPACE</span>
              <h1>Your ideas deserve<br />a beautiful space.</h1>
              <p>Organize your thoughts, capture new ideas, and make learning easier.</p>

              <button onClick={openCreate} className="banner-button">
                + Create a note <span>→</span>
              </button>
            </div>

            <div className="welcome-art">
              <div className="art-circle circle-one"></div>
              <div className="art-circle circle-two"></div>
              <div className="art-note">
                <div className="art-note-top">
                  <span>✦</span>
                  <span>MY IDEAS</span>
                </div>
                <div className="art-line long"></div>
                <div className="art-line medium"></div>
                <div className="art-line short"></div>
                <div className="art-highlight"></div>
              </div>
              <div className="art-sparkle">✧</div>
            </div>
          </section>

          {/* STATISTICS */}

          <section className="stats-grid">
            <div className="stat-card">
              <div className="stat-card-icon purple-icon">▤</div>
              <div>
                <span>TOTAL NOTES</span>
                <strong>{notes.length}</strong>
                <small>Your complete collection</small>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-card-icon blue-icon">✎</div>
              <div>
                <span>WORKSPACE</span>
                <strong>Personal</strong>
                <small>Your private learning space</small>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-card-icon orange-icon">✦</div>
              <div>
                <span>KEEP GOING</span>
                <strong>Stay curious</strong>
                <small>Every idea starts somewhere</small>
              </div>
            </div>
          </section>

          {/* CREATE NOTE */}

          <section className="editor-section" id="create-section">
            <div className="section-heading">
              <div>
                <span className="section-kicker">YOUR CREATIVE SPACE</span>
                <h2>{editingId ? "Edit your note" : "Create a new note"}</h2>
                <p>Write down something worth remembering.</p>
              </div>

              {editingId && <span className="edit-status">EDITING NOTE</span>}
            </div>

            <div className="editor-box">
              <input
                className="editor-title"
                placeholder="Give your note a title..."
                value={title}
                onChange={e => setTitle(e.target.value)}
              />

              <textarea
                className="editor-textarea"
                placeholder="Start writing your thoughts here..."
                value={content}
                onChange={e => setContent(e.target.value)}
                rows="5"
              />

              <div className="editor-bottom">
                <span>✧ Only you can access your personal notes.</span>

                <div>
                  {editingId && (
                    <button className="editor-cancel" onClick={cancelEdit}>
                      Cancel
                    </button>
                  )}

                  <button className="editor-save" onClick={saveNote}>
                    {editingId ? "Update Note" : "Save Note"} →
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* NOTES */}

          <section className="collection-section" id="notes-section">
            <div className="collection-heading">
              <div>
                <span className="section-kicker">YOUR KNOWLEDGE LIBRARY</span>
                <h2>My Notes <span>{notes.length}</span></h2>
                <p>All your thoughts, gathered in one place.</p>
              </div>

              <button onClick={openCreate} className="new-note-button">
                + New Note
              </button>
            </div>

            {filteredNotes.length === 0 ? (
              <div className="empty-library">
                <div className="empty-library-icon">✧</div>
                <h3>{notes.length === 0 ? "Your library is waiting" : "No notes found"}</h3>
                <p>
                  {notes.length === 0
                    ? "Create your first note and start building your knowledge library."
                    : "Try searching with a different title or keyword."}
                </p>

                {notes.length === 0 && (
                  <button onClick={openCreate}>Create your first note →</button>
                )}
              </div>
            ) : (
              <div className="library-grid">
                {filteredNotes.map((note, index) => (
                  <article
                    className={`library-card library-card-${index % 4}`}
                    key={note.id}
                  >
                    <div className="library-card-top">
                      <span className="library-note-symbol">✧</span>
                      <span className="library-note-number">
                        NOTE {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3>{note.title}</h3>
                    <p className="library-note-content">{note.content}</p>

                    <div className="library-card-footer">
                      <button onClick={() => editNote(note)}>
                        ✎ Edit
                      </button>

                      <button
                        className="library-delete"
                        onClick={() => deleteNote(note.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          <footer className="workspace-footer">
            <span>NoteSpace © 2026</span>
            <span>Designed for ideas that matter.</span>
          </footer>

        </main>
      </div>
    </div>
  );
}

export default App;

