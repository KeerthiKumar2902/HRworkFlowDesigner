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
* **State Management:** **Zustand** - Chosen for its boilerplate-free, hook-based API. Zustand serves as the centralized brain of the application. The UI controls, Canvas engine, validation logic, and the snapshot-based Undo/Redo history stack are entirely decoupled.
* **Layout Mathematics:** **Dagre.js** - Calculates physical X/Y coordinates for directed acyclic graphs based on node dimensions and edges.
* **Styling:** **Tailwind CSS** - Utilized for enterprise-grade, responsive styling. Global CSS variables override root rem values (`font-size: 14.4px`) to establish a dense, highly professional UI scale at 100% zoom. `lucide-react` is used for lightweight SVG iconography.

## Design Decisions & Assumptions

1. **Zustand over React Context API:**
   * **The Problem:** The React Context API inherently triggers a cascading re-render of all consuming components whenever any value inside the provider changes. In a highly interactive graph where the X/Y coordinates of nodes update on every pixel drag, the Context API would cause devastating rendering bottlenecks. 
   * **The Solution:** Zustand allows for granular, selector-based subscriptions. Only the specific component tied to a state slice (e.g., a node's title in the sidebar) re-renders when that slice mutates, completely bypassing wasteful renders of the massive canvas and preserving buttery-smooth 60FPS drag-and-drop interactions.

2. **Decoupling State from the React Flow Engine:**
   * React Flow can maintain its own internal node/edge state. However, I explicitly lifted this state out into the global Zustand store. This architectural decision guarantees that features sitting completely outside the canvas—such as the Sidebar's Node Configuration Panel, the JSON Export serialization logic, and the Sandbox Timeline Simulation—all pull from a single, reliable Source of Truth. The canvas becomes a pure visual representation of the data, rather than the owner of the data.

3. **Explicit Bezier Math for Dynamic Layouts:**
   * When seamlessly switching the entire UI between Horizontal and Vertical layouts, React Flow's default edge routing algorithm struggles to correctly interpret the physical constraints of our custom connection handles. By calculating the directed graph using `Dagre.js`, and subsequently forcibly overriding the `sourcePosition` and `targetPosition` strings within the node objects before passing them to the canvas, we provide absolute mathematical clarity to React Flow's internal SVG path generator. This prevents jagged, overlapping, or looping edges.

4. **Event-Driven Undo/Redo History Optimization:**
   * A traditional history stack blindly pushes state on every mutation. In a form-heavy configuration panel, this means capturing massive graph state snapshots on every single keystroke. To prevent memory flooding and browser lag, the stack architecture selectively takes deep-clone snapshots only on critical semantic events: `onNodeDragStop` (after a physical movement completes), `onConnect` (when a new relationship forms), and `onBlur` (when a user finishes typing in an input).

## What I Would Add With More Time (Future Work)

* **Backend Database Integration & Authentication:** Move beyond client-side JSON export by integrating a cloud backend (e.g., Node.js with PostgreSQL or Supabase). This would allow for RBAC (Role-Based Access Control) to restrict workflow creation strictly to HR Admins, while allowing standard employees to merely view or execute assigned workflows.
* **Real-time Multiplayer Collaboration:** Implementing CRDTs (Conflict-free Replicated Data Types) via WebSockets (e.g., Yjs combined with React Flow). This would upgrade the canvas into a multiplayer environment similar to Figma or Miro, allowing multiple HR specialists to collaboratively design, connect, and annotate a single workflow graph simultaneously, complete with live cursors.
* **Server-side Orchestration Engine:** Currently, the Sandbox simulates the workflow locally. In a true enterprise environment, this visual graph would be parsed by a backend orchestration engine (like Temporal or AWS Step Functions). I would build a robust webhook execution layer where "Automated Nodes" fire live API requests (e.g., triggering a Slack notification, provisioning a Google Workspace account, or sending an HTTP request to Workday) when a real-world workflow reaches that node.
* **Sub-Workflows & Nested Graphs:** As enterprise processes grow highly complex, the visual canvas can become cluttered. Building the ability to "Group" nodes or abstract an entire sequence into a single "Sub-Workflow" node would drastically improve UX. Double-clicking the node would drill the user down into an isolated, nested canvas.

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
