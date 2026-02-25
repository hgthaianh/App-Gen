import React, { useEffect, useState } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { Plus, GripVertical, Trash2 } from 'lucide-react';

interface Task {
    id: number;
    content: string;
    order: number;
}

interface Column {
    id: number;
    title: string;
    order: number;
    tasks: Task[];
}

const API_URL = 'http://localhost:3000/kanban';

function App() {
    const [columns, setColumns] = useState<Column[]>([]);
    const [newColumnTitle, setNewColumnTitle] = useState('');
    const [newTaskContents, setNewTaskContents] = useState<Record<number, string>>({});

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const res = await fetch(`${API_URL}/data`);
            const data = await res.json();
            setColumns(data);
        } catch (err) {
            console.error('Failed to fetch data', err);
        }
    };

    const addColumn = async () => {
        if (!newColumnTitle.trim()) return;
        try {
            await fetch(`${API_URL}/columns`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title: newColumnTitle }),
            });
            setNewColumnTitle('');
            fetchData();
        } catch (err) {
            console.error(err);
        }
    };

    const addTask = async (columnId: number) => {
        const content = newTaskContents[columnId];
        if (!content?.trim()) return;
        try {
            await fetch(`${API_URL}/columns/${columnId}/tasks`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ content }),
            });
            setNewTaskContents(prev => ({ ...prev, [columnId]: '' }));
            fetchData();
        } catch (err) {
            console.error(err);
        }
    };

    const deleteColumn = async (columnId: number) => {
        try {
            await fetch(`${API_URL}/columns/${columnId}`, { method: 'DELETE' });
            fetchData();
        } catch (err) {
            console.error(err);
        }
    };

    const deleteTask = async (taskId: number) => {
        try {
            await fetch(`${API_URL}/tasks/${taskId}`, { method: 'DELETE' });
            fetchData();
        } catch (err) {
            console.error(err);
        }
    };

    const onDragEnd = async (result: DropResult) => {
        const { source, destination, draggableId } = result;
        if (!destination) return;
        if (source.droppableId === destination.droppableId && source.index === destination.index) return;

        // Optimistic UI update
        const sourceCol = columns.find(c => c.id.toString() === source.droppableId);
        const destCol = columns.find(c => c.id.toString() === destination.droppableId);

        if (!sourceCol || !destCol) return;

        const newColumns = [...columns];
        const sourceTasks = Array.from(sourceCol.tasks);
        const taskIndex = sourceTasks.findIndex(t => t.id.toString() === draggableId);
        const [movedTask] = sourceTasks.splice(taskIndex, 1);

        if (source.droppableId === destination.droppableId) {
            sourceTasks.splice(destination.index, 0, movedTask);
            sourceCol.tasks = sourceTasks;
        } else {
            const destTasks = Array.from(destCol.tasks);
            destTasks.splice(destination.index, 0, movedTask);
            sourceCol.tasks = sourceTasks;
            destCol.tasks = destTasks;
        }
        setColumns(newColumns);

        // Persist
        try {
            await fetch(`${API_URL}/tasks/${draggableId}/move`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    targetColumnId: Number(destination.droppableId),
                    newOrder: destination.index
                }),
            });
            fetchData();
        } catch (err) {
            console.error(err);
            fetchData(); // revert
        }
    };

    return (
        <div className="h-screen bg-slate-900 bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 p-6 flex flex-col font-sans overflow-hidden">
            <header className="mb-6 flex items-center justify-between flex-shrink-0">
                <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 tracking-tight">
                    Kanban Board
                </h1>
                <div className="flex gap-2">
                    <input
                        type="text"
                        placeholder="New Column Title..."
                        className="px-4 py-2 rounded-lg bg-slate-800/80 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-inner backdrop-blur-sm"
                        value={newColumnTitle}
                        onChange={(e) => setNewColumnTitle(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && addColumn()}
                    />
                    <button
                        onClick={addColumn}
                        className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center gap-1 font-semibold transition-all shadow-lg hover:shadow-blue-500/50"
                    >
                        <Plus size={20} /> Add Column
                    </button>
                </div>
            </header>

            <DragDropContext onDragEnd={onDragEnd}>
                <div className="flex gap-6 overflow-x-auto pb-4 items-start flex-1 h-full min-h-0 custom-scrollbar">
                    {columns.map((column) => (
                        <div key={column.id} className="bg-slate-800/80 backdrop-blur-xl rounded-xl w-80 min-w-[320px] max-h-full flex flex-col shadow-2xl border border-slate-700/60 transition-all">
                            <div className="p-4 border-b border-slate-700/50 flex justify-between items-center bg-white/5 rounded-t-xl group">
                                <div className="flex items-center gap-2">
                                    <h2 className="font-bold text-lg text-slate-100">{column.title}</h2>
                                    <span className="bg-slate-700 text-slate-300 text-xs py-0.5 px-2 rounded-full font-medium">{column.tasks.length}</span>
                                </div>
                                <button
                                    onClick={() => deleteColumn(column.id)}
                                    className="text-slate-400 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-md hover:bg-white/5"
                                    title="Delete column"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>

                            <Droppable droppableId={column.id.toString()}>
                                {(provided, snapshot) => (
                                    <div
                                        ref={provided.innerRef}
                                        {...provided.droppableProps}
                                        className={`p-3 flex-1 overflow-y-auto custom-scrollbar transition-colors ${snapshot.isDraggingOver ? 'bg-slate-700/30' : ''}`}
                                        style={{ minHeight: '50px' }}
                                    >
                                        {column.tasks.map((task, index) => (
                                            <Draggable key={task.id} draggableId={task.id.toString()} index={index}>
                                                {(provided, snapshot) => (
                                                    <div
                                                        ref={provided.innerRef}
                                                        {...provided.draggableProps}
                                                        className={`mb-3 p-3 bg-slate-700/80 border border-slate-600/60 rounded-lg shadow-sm flex items-start gap-2 group transition-all ${snapshot.isDragging ? 'shadow-2xl shadow-blue-900/40 border-blue-500 scale-105 z-50' : 'hover:border-slate-500/80 hover:bg-slate-700'}`}
                                                        style={{ ...provided.draggableProps.style }}
                                                    >
                                                        <div
                                                            {...provided.dragHandleProps}
                                                            className="text-slate-500 mt-0.5 opacity-50 hover:opacity-100 cursor-grab active:cursor-grabbing transition-opacity"
                                                        >
                                                            <GripVertical size={16} />
                                                        </div>
                                                        <p className="text-slate-200 text-sm leading-relaxed flex-1 break-words">{task.content}</p>
                                                        <button
                                                            onClick={() => deleteTask(task.id)}
                                                            className="text-slate-400 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity p-1 -mt-1 -mr-1 rounded-md hover:bg-white/5"
                                                            title="Delete task"
                                                        >
                                                            <Trash2 size={14} />
                                                        </button>
                                                    </div>
                                                )}
                                            </Draggable>
                                        ))}
                                        {provided.placeholder}
                                    </div>
                                )}
                            </Droppable>

                            <div className="p-3 border-t border-slate-700/50 mt-auto bg-white/5 rounded-b-xl">
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        placeholder="Add a card..."
                                        className="flex-1 bg-slate-900/60 border border-slate-700/80 text-slate-200 text-sm rounded-md px-3 py-2 leading-tight focus:outline-none focus:ring-1 focus:ring-blue-500 shadow-inner"
                                        value={newTaskContents[column.id] || ''}
                                        onChange={(e) => setNewTaskContents(prev => ({ ...prev, [column.id]: e.target.value }))}
                                        onKeyDown={(e) => e.key === 'Enter' && addTask(column.id)}
                                    />
                                    <button
                                        onClick={() => addTask(column.id)}
                                        className="bg-slate-700/80 hover:bg-slate-600/80 text-slate-200 p-2 rounded-md transition-colors"
                                    >
                                        <Plus size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </DragDropContext>
        </div>
    );
}

export default App;
