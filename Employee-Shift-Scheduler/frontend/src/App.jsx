import React, { useState, useEffect } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";

export default function App() {
    const [events, setEvents] = useState([]);

    useEffect(() => {
        fetch("http://localhost:8000/shifts")
            .then((res) => res.json())
            .then((data) => setEvents(data))
            .catch((err) => console.log("Failed to load shifts", err));
    }, []);

    const handleDateSelect = (selectInfo) => {
        let employeeName = prompt("Please enter the employee's name for this shift");
        let calendarApi = selectInfo.view.calendar;
        calendarApi.unselect();

        if (employeeName) {
            const newShift = {
                id: String(new Date().getTime()),
                title: employeeName,
                start: selectInfo.startStr,
                end: selectInfo.endStr,
                employee: employeeName
            };

            fetch("http://localhost:8000/shifts", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newShift)
            })
                .then(res => res.json())
                .then(savedShift => setEvents([...events, savedShift]));
        }
    };

    return (
        <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
            <h2>Employee Shift Scheduler</h2>
            <p>Click and drag on the calendar to assign a shift.</p>
            <div style={{ marginTop: "20px", background: "#fff", padding: "10px", borderRadius: "8px", border: "1px solid #ddd" }}>
                <FullCalendar
                    plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                    headerToolbar={{
                        left: 'prev,next today',
                        center: 'title',
                        right: 'dayGridMonth,timeGridWeek,timeGridDay'
                    }}
                    initialView="timeGridWeek"
                    editable={true}
                    selectable={true}
                    selectMirror={true}
                    dayMaxEvents={true}
                    events={events}
                    select={handleDateSelect}
                />
            </div>
        </div>
    );
}
