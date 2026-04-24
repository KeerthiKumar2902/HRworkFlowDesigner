import React, { useState } from 'react';
import { X, Play, Loader2, CheckCircle, AlertCircle, AlertTriangle } from 'lucide-react';
import useWorkflowStore from '../store/workflowStore';
import { simulateWorkflow } from '../api/mockApi';

const SandboxPanel = () => {
  const isSandboxOpen = useWorkflowStore((state) => state.isSandboxOpen);
  const toggleSandbox = useWorkflowStore((state) => state.toggleSandbox);
  const nodes = useWorkflowStore((state) => state.nodes);
  const edges = useWorkflowStore((state) => state.edges);

  const [logs, setLogs] = useState([]);
  const [isRunning, setIsRunning] = useState(false);

  const handleRunSimulation = async () => {
    setIsRunning(true);
    setLogs([]);
    
    // Simulate API call payload
    const workflowJson = {
      nodes: JSON.parse(JSON.stringify(nodes)),
      edges: JSON.parse(JSON.stringify(edges)),
    };

    const resultLogs = await simulateWorkflow(workflowJson);
    setLogs(resultLogs);
    setIsRunning(false);
  };

  if (!isSandboxOpen) return null;

  return (
    <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-white border-t border-gray-300 shadow-2xl z-50 flex flex-col transform transition-transform duration-300 ease-in-out">
      <div className="flex items-center justify-between px-6 py-3 border-b border-gray-200 bg-gray-50">
        <h2 className="text-lg font-bold text-gray-800 flex items-center">
          <Play size={18} className="mr-2 text-blue-600" /> Sandbox Testing Environment
        </h2>
        <div className="flex items-center space-x-4">
          <button
            onClick={handleRunSimulation}
            disabled={isRunning}
            className="flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md shadow-sm hover:bg-blue-700 disabled:opacity-50 transition-colors"
          >
            {isRunning ? <Loader2 size={16} className="animate-spin mr-2" /> : <Play size={16} className="mr-2" />}
            {isRunning ? 'Running...' : 'Run Simulation'}
          </button>
          <button
            onClick={toggleSandbox}
            className="text-gray-500 hover:text-gray-800 transition-colors p-1 rounded-md hover:bg-gray-200"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
        {logs.length === 0 && !isRunning && (
          <div className="flex flex-col items-center justify-center h-full text-gray-500">
            <p>Click "Run Simulation" to see the execution steps.</p>
          </div>
        )}

        {isRunning && logs.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-gray-500">
            <Loader2 size={32} className="animate-spin text-blue-500 mb-4" />
            <p>Simulating workflow execution...</p>
          </div>
        )}

        <div className="space-y-4 max-w-3xl mx-auto">
          {logs.map((log, index) => {
            let Icon = CheckCircle;
            let iconColor = 'text-green-500';
            let bgColor = 'bg-white';
            let borderColor = 'border-gray-200';

            if (log.status === 'Failed') {
              Icon = AlertCircle;
              iconColor = 'text-red-500';
              bgColor = 'bg-red-50';
              borderColor = 'border-red-200';
            } else if (log.status === 'Warning') {
              Icon = AlertTriangle;
              iconColor = 'text-yellow-500';
              bgColor = 'bg-yellow-50';
              borderColor = 'border-yellow-200';
            }

            return (
              <div key={index} className={`flex items-start p-4 border rounded-lg shadow-sm ${bgColor} ${borderColor}`}>
                <div className="mt-0.5 mr-4 flex-shrink-0">
                  <Icon size={24} className={iconColor} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-gray-900">
                      Step {log.step}: {log.nodeType} ({log.label})
                    </h3>
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                      log.status === 'Success' ? 'bg-green-100 text-green-800' :
                      log.status === 'Warning' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {log.status}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-gray-700">{log.message}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SandboxPanel;
