import React, { useState, useEffect } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

export default function App() {
    const [standups, setStandups] = useState([]);

    useEffect(() => {
        fetch("http://localhost:8000/standups/")
            .then((res) => res.json())
            .then((data) => setStandups(data))
            .catch((err) => console.log(err));
    }, []);

    const onDragEnd = (result) => {
        if (!result.destination) return;
        const items = Array.from(standups);
        const [reorderedItem] = items.splice(result.source.index, 1);
        items.splice(result.destination.index, 0, reorderedItem);
        setStandups(items);
    };

    return (
        <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
            <h1>Remote Standup Board</h1>
            <DragDropContext onDragEnd={onDragEnd}>
                <Droppable droppableId="standups">
                    {(provided) => (
                        <div {...provided.droppableProps} ref={provided.innerRef} style={{ marginTop: "2rem" }}>
                            {standups.map((item, index) => (
                                <Draggable key={item.id.toString()} draggableId={item.id.toString()} index={index}>
                                    {(provided) => (
                                        <div
                                            ref={provided.innerRef}
                                            {...provided.draggableProps}
                                            {...provided.dragHandleProps}
                                            style={{
                                                padding: "1rem",
                                                marginBottom: "1rem",
                                                border: "1px solid #ccc",
                                                borderRadius: "8px",
                                                background: "#fff",
                                                ...provided.draggableProps.style,
                                            }}
                                        >
                                            <h3>{item.user}</h3>
                                            <p><strong>Yesterday:</strong> {item.yesterday}</p>
                                            <p><strong>Today:</strong> {item.today}</p>
                                            <p><strong>Blockers:</strong> {item.blockers}</p>
                                        </div>
                                    )}
                                </Draggable>
                            ))}
                            {provided.placeholder}
                        </div>
                    )}
                </Droppable>
            </DragDropContext>
        </div>
    );
}
