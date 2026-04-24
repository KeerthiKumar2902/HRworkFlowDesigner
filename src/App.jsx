import React from 'react';
import { ReactFlowProvider } from 'reactflow';
import Toolbar from './components/Toolbar';
import Sidebar from './components/Sidebar';
import WorkflowCanvas from './components/WorkflowCanvas';
import NodeConfigPanel from './components/NodeConfigPanel';
import SandboxPanel from './components/SandboxPanel';

function App() {
  return (
    <div className="w-full h-screen bg-gray-50 flex flex-col overflow-hidden relative">
      <Toolbar />
      <div className="flex flex-1 overflow-hidden relative">
        <Sidebar />
        <ReactFlowProvider>
          <WorkflowCanvas />
        </ReactFlowProvider>
        <NodeConfigPanel />
        <SandboxPanel />
      </div>
    </div>
  );
}

export default App;
