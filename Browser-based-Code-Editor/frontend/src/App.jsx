import React, { useState } from "react";
import Editor from "@monaco-editor/react";

export default function App() {
    const [code, setCode] = useState("print('Hello from Python!')");
    const [language, setLanguage] = useState("python");
    const [output, setOutput] = useState("");
    const [isRunning, setIsRunning] = useState(false);

    const handleExecute = async () => {
        setIsRunning(true);
        setOutput("Executing...");
        try {
            const res = await fetch("http://localhost:8000/execute", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ language, code }),
            });
            const data = await res.json();
            setOutput(data.output || "No output returned.");
        } catch (err) {
            setOutput(`Error: ${err.message}`);
        } finally {
            setIsRunning(false);
        }
    };

    return (
        <div style={{ display: "flex", flexDirection: "column", height: "100vh", fontFamily: "sans-serif" }}>
            <div style={{ padding: "1rem", background: "#f1f5f9", display: "flex", alignItems: "center", gap: "1rem", borderBottom: "1px solid #e2e8f0" }}>
                <h2 style={{ margin: 0, fontSize: "1.2rem" }}>Code Editor</h2>

                <select
                    value={language}
                    onChange={(e) => {
                        setLanguage(e.target.value);
                        setCode(e.target.value === "python" ? "print('Hello from Python!')" : "console.log('Hello from JavaScript!');");
                    }}
                    style={{ padding: "0.5rem", borderRadius: "4px", border: "1px solid #ccc" }}
                >
                    <option value="python">Python</option>
                    <option value="javascript">JavaScript</option>
                </select>

                <button
                    onClick={handleExecute}
                    disabled={isRunning}
                    style={{ padding: "0.5rem 1rem", background: "#2563eb", color: "#fff", border: "none", borderRadius: "4px", cursor: isRunning ? "not-allowed" : "pointer" }}
                >
                    {isRunning ? "Running..." : "Run Code"}
                </button>
            </div>

            <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
                <div style={{ width: "60%", borderRight: "1px solid #e2e8f0" }}>
                    <Editor
                        height="100%"
                        language={language}
                        theme="vs-dark"
                        value={code}
                        onChange={(val) => setCode(val)}
                    />
                </div>

                <div style={{ width: "40%", padding: "1rem", background: "#1e1e1e", color: "#d4d4d4", overflowY: "auto" }}>
                    <h3 style={{ marginTop: 0, color: "#9cdcfe" }}>Console Output</h3>
                    <pre style={{ whiteSpace: "pre-wrap", fontFamily: "monospace" }}>{output}</pre>
                </div>
            </div>
        </div>
    );
}
