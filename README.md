# VectorShift Pipeline Builder

> **Candidate:** Ravi Ranjan Bhardwaj  
> **GitHub:** [RaviRanjanBhardwaj](https://github.com/RaviRanjanBhardwaj)  
> **Assessment:** Frontend Technical Assessment  
> **Assessment Folder:** [Google Drive](https://drive.google.com/drive/u/2/folders/1ENWF8SIfbMw_wA5VxSoLMGacffndOOzJ)  
> **Submission Form:** [Google Form](https://docs.google.com/forms/d/e/1FAIpQLScNtJQik7RflO1yN9cvpEOQBV3cdg351wgZOxiieDvlW0AH9w/viewform?usp=header)

---

## Overview

A visual pipeline builder for creating and validating AI data processing workflows. Built with **React**, **React Flow**, **Zustand**, and **FastAPI** — featuring a node-based drag-and-drop interface with real-time DAG validation.

![Tech Stack](https://img.shields.io/badge/React-18-61dafb?logo=react)
![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?logo=fastapi)
![React Flow](https://img.shields.io/badge/ReactFlow-11-ff0072)
![Zustand](https://img.shields.io/badge/Zustand-4-443e38)

---

## Features

### Part 1 — Node Abstraction
- **`BaseNode`** component that eliminates code duplication across all node types
- **9 node types** total (4 core + 5 new) — all built using the `BaseNode` abstraction
- Adding a new node type requires only ~15 lines of configuration code

| Node | Type | Description |
|------|------|-------------|
| ⬅ Input | I/O | Data entry point (Text/File) |
| 📤 Output | I/O | Data exit point (Text/Image) |
| 🧠 LLM | AI | Large Language Model processor |
| 📝 Text | Processing | Template text with variable parsing |
| ⚙️ Transform | Processing | Data transformation (uppercase, trim, etc.) |
| 🌐 API Call | Processing | HTTP request node (GET/POST/PUT/DELETE) |
| 🔍 Filter | Logic | Conditional data filtering with pass/reject |
| 🔀 Condition | Logic | If/Else branching with true/false outputs |
| 🔗 Merger | Logic | Combine multiple inputs into one output |

### Part 2 — Styling
- **Dark theme** with glassmorphism-inspired node cards
- Per-node-type **accent colors** for instant visual identification
- **Smooth animations** — hover effects, entrance animations, handle glow
- **Inter** typeface via Google Fonts for premium typography
- Responsive layout supporting desktop and tablet
- Custom-styled ReactFlow controls and minimap

### Part 3 — Text Node Enhancement
- **Auto-resizing textarea** that grows/shrinks with content
- **Real-time variable parsing** — type `{{variableName}}` to create dynamic inputs
- **Dynamic handle creation** — each unique `{{variable}}` generates a new input handle on the left
- Handles appear/disappear as variables are added/removed from text
- Uses regex: `/\{\{\s*(\w+)\s*\}\}/g`

### Part 4 — Backend Integration
- **FastAPI** backend with `/pipelines/parse` endpoint
- **Pydantic** models for type-safe request validation
- **Kahn's algorithm** (BFS topological sort) for DAG cycle detection
- Returns `num_nodes`, `num_edges`, and `is_dag` (boolean)
- Frontend **Submit** button sends pipeline state and displays results via alert

---

## Project Structure

```
vectorshift-assessment/
├── frontend/                   # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── index.js            # Entry point
│   │   ├── index.css           # Design system & global styles
│   │   ├── App.js              # Main app with ReactFlow canvas
│   │   ├── store.js            # Zustand state management
│   │   ├── toolbar.js          # Drag-and-drop sidebar
│   │   ├── draggableNode.js    # Draggable node wrapper
│   │   ├── submit.js           # Pipeline submission button
│   │   └── nodes/
│   │       ├── BaseNode.js     # ★ Reusable base node component
│   │       ├── BaseNode.css    # Node styling
│   │       ├── inputNode.js    # Input node
│   │       ├── outputNode.js   # Output node
│   │       ├── llmNode.js      # LLM node
│   │       ├── textNode.js     # Text node with variable parsing
│   │       ├── transformerNode.js  # Transform node
│   │       ├── mergerNode.js   # Merger node
│   │       ├── filterNode.js   # Filter node
│   │       ├── apiNode.js      # API call node
│   │       └── conditionalNode.js  # Conditional node
│   ├── package.json
│   └── .env
├── backend/                    # FastAPI backend
│   ├── main.py                 # API server with DAG validation
│   └── requirements.txt
└── README.md
```

---

## Quick Start

### Prerequisites
- **Node.js** ≥ 16.x and **npm** ≥ 8.x
- **Python** ≥ 3.8 and **pip**

### 1. Backend Setup

```bash
cd backend

# Create virtual environment (recommended)
python -m venv venv
source venv/bin/activate     # Linux/Mac
# OR
venv\Scripts\activate        # Windows

# Install dependencies
pip install -r requirements.txt

# Start the server
uvicorn main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`. Visit `http://localhost:8000/docs` for the interactive Swagger documentation.

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```

The app will open at `http://localhost:3000`.

---

## Usage

1. **Drag nodes** from the left sidebar onto the canvas
2. **Connect nodes** by clicking and dragging between handles (colored dots)
3. **Configure nodes** using the input fields, dropdowns, and text areas
4. **Text Node**: Type `{{variableName}}` to auto-create input handles
5. **Submit**: Click the "Submit Pipeline" button to validate the pipeline as a DAG

---

## API Reference

### `GET /`
Health check endpoint.

**Response:** `{"Ping": "Pong"}`

### `POST /pipelines/parse`
Validate a pipeline graph.

**Request Body:**
```json
{
  "nodes": [
    { "id": "node_0", "type": "customInput", "data": {}, "position": {"x": 0, "y": 0} }
  ],
  "edges": [
    { "source": "node_0", "target": "node_1", "sourceHandle": "...", "targetHandle": "..." }
  ]
}
```

**Response:**
```json
{
  "num_nodes": 3,
  "num_edges": 2,
  "is_dag": true
}
```

---

## Architecture Decisions

| Decision | Rationale |
|----------|-----------|
| **BaseNode abstraction** | Single component handles header, body, and handles for all node types — eliminates 90%+ code duplication |
| **Zustand** over Context API | Simpler API, better performance with selective re-renders, no provider nesting |
| **Kahn's algorithm** for DAG check | O(V+E) time complexity, handles disconnected graphs, more intuitive than DFS |
| **Vanilla CSS** with custom properties | Full control, no build-time overhead, easy theming via CSS variables |
| **Pydantic models** | Type-safe request validation with automatic error messages |

---

## Testing Checklist

- [x] All 9 node types drag and drop onto canvas
- [x] Nodes connect via handles (source → target)
- [x] Input/Output nodes have configurable Name and Type fields
- [x] LLM node has system, prompt (inputs) and response (output) handles
- [x] Text node textarea auto-resizes on input
- [x] Text node parses `{{variable}}` and creates dynamic input handles
- [x] Removing a variable from text removes the corresponding handle
- [x] Submit button sends pipeline to backend
- [x] Alert shows correct `num_nodes`, `num_edges`, `is_dag`
- [x] Valid DAG returns `is_dag: true`
- [x] Pipeline with cycles returns `is_dag: false`
- [x] Backend health check at `/` returns `{"Ping": "Pong"}`
- [x] CORS works between frontend (3000) and backend (8000)
- [x] All nodes use BaseNode abstraction (no duplicated JSX)

---

## Screen Recording Script

> Use this as a guide when recording your demo walkthrough.

1. **Introduction** (15s): "Hi, I'm Ravi Ranjan Bhardwaj. This is my submission for the VectorShift Frontend Technical Assessment."
2. **Show the toolbar** (10s): Point out the 3 categories and 9 node types.
3. **Drag nodes** (30s): Drag Input → Text → LLM → Output onto the canvas.
4. **Connect nodes** (20s): Connect them in a pipeline: Input → Text → LLM → Output.
5. **Text Node Variables** (30s): Type `Hello {{name}}, welcome to {{company}}` — show 2 dynamic handles appearing.
6. **Auto-resize** (10s): Paste a long paragraph — show textarea growing.
7. **Submit valid DAG** (15s): Click Submit → show alert with `is_dag: true`.
8. **Create a cycle** (20s): Add an edge from Output back to Input → Submit → show `is_dag: false`.
9. **Code walkthrough** (30s): Briefly show BaseNode.js, textNode.js, and main.py.
10. **Wrap up** (10s): "Thank you for reviewing my submission."

**Total target: ~3 minutes**

---

## License

This project was built as part of the VectorShift technical assessment process.
