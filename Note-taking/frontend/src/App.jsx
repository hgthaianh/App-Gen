import { useState, useEffect } from 'react'
import ReactMarkdown from 'react-markdown'

const API_URL = 'http://localhost:8000/notes/';

function App() {
    const [notes, setNotes] = useState([]);
    const [currentNote, setCurrentNote] = useState(null);
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');

    useEffect(() => {
        fetchNotes();
    }, []);

    const fetchNotes = async () => {
        try {
            const response = await fetch(API_URL);
            if (response.ok) {
                const data = await response.json();
                setNotes(data);
            }
        } catch (error) {
            console.error('Error fetching notes:', error);
        }
    };

    const saveNote = async () => {
        try {
            if (currentNote) {
                const response = await fetch(`${API_URL}${currentNote.id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ title, content })
                });
                if (response.ok) {
                    fetchNotes();
                }
            } else {
                const response = await fetch(API_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ title, content })
                });
                if (response.ok) {
                    const newNote = await response.json();
                    setCurrentNote(newNote);
                    fetchNotes();
                }
            }
        } catch (error) {
            console.error('Error saving note:', error);
        }
    };

    const deleteNote = async (id) => {
        try {
            const response = await fetch(`${API_URL}${id}`, {
                method: 'DELETE'
            });
            if (response.ok) {
                if (currentNote && currentNote.id === id) {
                    setCurrentNote(null);
                    setTitle('');
                    setContent('');
                }
                fetchNotes();
            }
        } catch (error) {
            console.error('Error deleting note:', error);
        }
    };

    const selectNote = (note) => {
        setCurrentNote(note);
        setTitle(note.title);
        setContent(note.content);
    };

    const createNewNote = () => {
        setCurrentNote(null);
        setTitle('');
        setContent('');
    };

    return (
        <div className="flex h-screen bg-gray-100 font-sans text-gray-800">
            {/* Sidebar */}
            <div className="w-1/4 min-w-[250px] bg-white shadow-xl z-10 flex flex-col border-r border-gray-200">
                <div className="p-6 border-b border-gray-200 flex justify-between items-center bg-gray-50">
                    <h1 className="text-xl font-black text-gray-800 tracking-tight">📝 Notes</h1>
                </div>
                <div className="p-4 border-b border-gray-200">
                    <button
                        onClick={createNewNote}
                        className="w-full bg-blue-600 text-white font-medium px-4 py-2.5 rounded-lg hover:bg-blue-700 shadow-sm transition-all active:scale-[0.98]"
                    >
                        + New Note
                    </button>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-2 bg-gray-50">
                    {notes.length === 0 && (
                        <div className="text-center text-gray-500 text-sm mt-10">No notes yet. Create one!</div>
                    )}
                    {notes.map(note => (
                        <div
                            key={note.id}
                            className={`p-4 rounded-xl cursor-pointer flex justify-between items-start group transition-all duration-200 ${currentNote?.id === note.id ? 'bg-white shadow-md border-l-4 border-blue-500' : 'bg-transparent hover:bg-white hover:shadow-sm border-l-4 border-transparent'}`}
                            onClick={() => selectNote(note)}
                        >
                            <div className="overflow-hidden">
                                <h3 className="font-semibold text-gray-800 truncate">{note.title || 'Untitled Note'}</h3>
                                <p className="text-xs text-gray-500 mt-1 truncate">{note.content || 'No content...'}</p>
                            </div>
                            <button
                                onClick={(e) => { e.stopPropagation(); deleteNote(note.id); }}
                                className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity ml-2"
                                title="Delete note"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                                </svg>
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Main Content Areas */}
            <div className="flex-1 flex flex-col h-full bg-white relative">
                <div className="px-6 py-4 border-b border-gray-200 bg-white flex justify-between items-center shadow-sm z-0">
                    <input
                        type="text"
                        placeholder="Note Title..."
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="text-3xl font-bold outline-none bg-transparent w-full text-gray-800 placeholder-gray-300"
                    />
                    <button
                        onClick={saveNote}
                        className="ml-6 bg-green-500 text-white font-medium px-6 py-2.5 rounded-lg shadow-sm hover:bg-green-600 transition-all active:scale-[0.98] whitespace-nowrap"
                    >
                        Save Note
                    </button>
                </div>

                <div className="flex-1 flex flex-row overflow-hidden">
                    {/* Editor */}
                    <div className="w-1/2 p-0 border-r border-gray-200 bg-gray-50 h-full overflow-hidden flex flex-col">
                        <div className="px-6 py-2 bg-gray-200 text-xs font-bold text-gray-500 uppercase tracking-wider">Editor</div>
                        <textarea
                            className="flex-1 w-full bg-transparent p-6 resize-none outline-none text-gray-800 font-mono text-base leading-relaxed"
                            placeholder="# Start writing your markdown here..."
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                        ></textarea>
                    </div>

                    {/* Preview */}
                    <div className="w-1/2 p-0 bg-white h-full overflow-hidden flex flex-col">
                        <div className="px-6 py-2 bg-blue-50 text-xs font-bold text-blue-600 uppercase tracking-wider border-b border-blue-100">Live Preview</div>
                        <div className="p-8 h-full overflow-y-auto">
                            {content ? (
                                <div className="prose max-w-none">
                                    <ReactMarkdown>{content}</ReactMarkdown>
                                </div>
                            ) : (
                                <div className="h-full flex items-center justify-center text-gray-300 pointer-events-none">
                                    <div className="text-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto mb-4 border-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                        </svg>
                                        <p className="text-xl font-medium">Preview Area</p>
                                        <p className="text-sm mt-2">Write markdown on the left to see it rendered here.</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default App;
