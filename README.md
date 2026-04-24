# HR Workflow Designer

A robust, full-screen visual workflow builder designed specifically for HR administrators to construct, test, and manage internal business processes, such as new hire onboarding or leave approvals.

This application provides a highly interactive, drag-and-drop canvas interface that empowers users to design complex workflows without writing a single line of code.

## 🚀 Features

* **Interactive Drag-and-Drop Canvas:** Seamlessly build workflows using 5 distinct, custom node types:
  * `Start`: The workflow entry point.
  * `Task`: Actionable items with assignees and due dates.
  * `Approval`: Gated steps requiring manager/HR sign-off.
  * `Automated Action`: System-triggered events (e.g., sending emails).
  * `End`: The workflow conclusion and summary generation.
* **Dynamic Node Configuration:** A context-aware side panel providing real-time, two-way data binding for whichever node is actively selected.
* **Expandable Metadata:** Nodes feature built-in toggles to expand and view critical metadata (assignees, roles, actions) directly on the canvas without needing to open the config panel.
* **Advanced Graph Logic & Validation:** Built-in structural validation utilizing Depth-First Search (DFS) cycle detection to prevent infinite loops, alongside checks for missing connections or orphaned nodes.
* **Dynamic Auto-Layout:** Integrated `Dagre.js` for intelligent graph routing. Switch seamlessly between Horizontal (Left-to-Right) and Vertical (Top-to-Bottom) orientations with automatic connection handle repositioning.
* **State Persistence:** Full JSON serialization allows administrators to easily export complex workflow graphs and import them later.
* **Sandbox Simulation:** An integrated mock API layer that parses the JSON graph and generates a step-by-step simulated execution timeline for testing.
* **Power User Tools:** 
  * A robust, snapshot-based Undo/Redo history stack.
  * The ability to save perfectly configured nodes as reusable "Templates" for rapid workflow assembly.

## 🏗️ Architecture & Tech Stack

This project was built with a strict adherence to clean, scalable frontend architecture:

* **Vite + React (JavaScript):** Chosen for lightning-fast HMR (Hot Module Replacement) and optimized production builds. React provides the component-driven foundation.
* **State Management (Zustand):** Zustand serves as the centralized brain of the application. The UI, Canvas interactions, and Undo/Redo history stack are entirely decoupled, ensuring high performance and predictable state mutations without prop-drilling.
* **Styling (Tailwind CSS):** Utilized for enterprise-grade, responsive styling. Tailwind allows for rapid iteration of clean, consistent UI components. `lucide-react` is used for modern, lightweight iconography.
* **Canvas Engine (React Flow):** Powers the core node-based visual interface, custom SVG edge routing, and viewport controls (zoom, pan, minimap).

### Directory Structure

The repository follows a modular, feature-based organization:
* `/src/components/`: Reusable UI elements (Sidebar, Toolbar, NodeConfigPanel, SandboxPanel).
* `/src/nodes/`: Custom React Flow node definitions determining the visual structure of the workflow steps.
* `/src/store/`: The centralized Zustand state (`workflowStore.js`) managing graph data, history, and metadata.
* `/src/utils/`: Pure utility functions, such as the `Dagre` layout algorithms (`layoutUtils.js`).

## 💻 Local Setup & Deployment

To run this project locally:

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```
4. Open your browser to the local address provided by Vite (typically `http://localhost:5173`).

### Deployment

This project is fully configured for seamless deployment on Vercel. It includes a `vercel.json` configuration file that automatically rewrites all incoming traffic to `index.html`, ensuring proper routing for the single-page application.

To deploy, simply import the GitHub repository into your Vercel dashboard and click **Deploy**. Vercel will automatically detect the Vite framework and apply the correct build settings.
