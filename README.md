# HR Workflow Designer - Enterprise Process Orchestration

**Live Demo:** [https://hrwork-flow-designer.vercel.app/](https://hrwork-flow-designer.vercel.app/)

![HR Workflow Designer](./screenshot.png)

## Objective
The HR Workflow Designer is a robust, interactive, and production-ready drag-and-drop canvas application engineered for HR administrators and operations teams. Its primary goal is to democratize business process management by allowing non-technical users to visually construct, validate, and simulate complex internal workflows (such as multi-stage onboarding, dynamic approval chains, or automated email triggers) completely code-free.

## Features Completed
* **Interactive Drag-and-Drop Canvas:** Seamlessly build workflows using 5 distinct, highly-customized node types (Start, Task, Approval, Automated Action, End). The nodes are fully interactive with hover states, intuitive bezier curve handles, and dynamic expandable metadata toggles to view critical information (assignees, roles, API actions) directly on the canvas without opening panels.
* **Dynamic Node Configuration & Two-Way Binding:** A context-aware side panel provides real-time data binding. Any updates to a selected node's title, assignee, or due dates immediately reflect on the visual canvas. Every node maintains an internal `editHistory` tracking modification timestamps.
* **Advanced Sandbox Simulation:** Features a dedicated "Sandbox" panel powered by a mock API layer. The Sandbox parses the current workflow graph JSON and generates a step-by-step simulated execution timeline, verifying that data flows sequentially from the Start Node through Tasks and Approvals to the End Node.
* **Structural Graph Validation:** A built-in validation engine utilizing Depth-First Search (DFS) algorithms. It actively scans the graph to detect and prevent infinite cyclical loops, identify orphaned/disconnected nodes, and enforce proper entry/exit points, surfacing a floating toast notification upon validation.
* **State Persistence (Import/Export):** A full JSON serialization engine allows administrators to instantly export their massive, complex workflow graphs as dynamic `.json` files and securely import them later, effectively turning the canvas into a persistent GUI database.
* **Reusable Node Templates:** A major power-user feature allowing users to perfectly configure a node (e.g., a specific "IT Provisioning" task) and save it as a "Template". These templates appear in the sidebar and can be dragged onto the canvas indefinitely to rapidly assemble standard workflows.
* **Intelligent Auto-Layout (Dagre):** Integrates `Dagre.js` for directed graph routing. A global toolbar toggle allows users to seamlessly switch the entire canvas between Horizontal (Left-to-Right) and Vertical (Top-to-Bottom) orientations, with the internal math engine dynamically repositioning all `source` and `target` handles and snapping the Bezier curves.

## Architecture & Tech Stack
* **Framework:** **React + Vite** - Chosen for lightning-fast Hot Module Replacement (HMR) and optimized, minified production builds.
* **Graph Engine:** **React Flow** - Powers the core node-based visual interface, custom SVG edge routing, and viewport controls (zoom, pan, minimap).
* **State Management:** **Zustand** - Chosen for its boilerplate-free, hook-based API. Zustand serves as the centralized brain of the application. The UI controls, Canvas engine, validation logic, and the snapshot-based Undo/Redo history stack are entirely decoupled. This ensures high performance and predictable state mutations without prop-drilling or React Context performance bottlenecks.
* **Layout Mathematics:** **Dagre.js** - Calculates physical X/Y coordinates for directed acyclic graphs based on node dimensions and edges.
* **Styling:** **Tailwind CSS** - Utilized for enterprise-grade, responsive styling. Global CSS variables override root rem values (`font-size: 14.4px`) to establish a dense, highly professional UI scale at 100% zoom. `lucide-react` is used for lightweight SVG iconography.

## Design Decisions & Assumptions
1. **Decoupling State from Canvas Components:** The entire workflow state (nodes, edges, nodeTemplates, history stack) lives in a centralized Zustand store rather than React Flow's local component state. This architectural decision ensures that features like JSON Export, Sandbox Simulation, and Undo/Redo work globally and reliably regardless of which UI component triggers them.
2. **Explicit Bezier Math for Dynamic Layouts:** When switching between Horizontal and Vertical layouts, the application uses Dagre to calculate new positions, but immediately overrides the `sourcePosition` and `targetPosition` of every single node object in the store. This forces React Flow's internal math engine to seamlessly redraw the SVG bezier curves perfectly aligned to the new layout orientation, preventing visual bugs.
3. **Optimized Undo/Redo Snapshots:** Instead of pushing a history state on every single keystroke in the config panel, snapshots are strategically taken `onNodeDragStop` and `onBlur`. This prevents history stack flooding and ensures memory efficiency.

## What I Would Add With More Time
* **Backend Database Integration:** Move beyond local JSON import/export and the mock Sandbox API by integrating a REST or GraphQL backend (e.g., Supabase, Firebase, or Node/Express/PostgreSQL) to persist templates and active workflow execution logs.
* **Real-time Multiplayer Collaboration:** Implement CRDTs (Conflict-free Replicated Data Types) via WebSockets (e.g., Yjs or Socket.io) to allow multiple administrators to edit, connect, and comment on the same workflow graph simultaneously with live cursors.

## How to Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/KeerthiKumar2902/HRworkFlowDesigner.git
   ```

2. Navigate to the project directory:
   ```bash
   cd HRworkFlowDesigner
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```
