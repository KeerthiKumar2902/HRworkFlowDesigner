import React, { useState, useRef } from 'react';
import { Undo2, Redo2, Trash2, Wand2, CheckCircle, AlertTriangle, Download, Upload, PlayCircle } from 'lucide-react';
import useWorkflowStore from '../store/workflowStore';

const Toolbar = () => {
  const undo = useWorkflowStore((state) => state.undo);
  const redo = useWorkflowStore((state) => state.redo);
  const deleteSelected = useWorkflowStore((state) => state.deleteSelected);
  const canUndo = useWorkflowStore((state) => state.canUndo());
  const canRedo = useWorkflowStore((state) => state.canRedo());
  const applyLayout = useWorkflowStore((state) => state.applyLayout);
  const validateWorkflow = useWorkflowStore((state) => state.validateWorkflow);
  const nodes = useWorkflowStore((state) => state.nodes);
  const edges = useWorkflowStore((state) => state.edges);
  const workflowName = useWorkflowStore((state) => state.workflowName);
  const importWorkflow = useWorkflowStore((state) => state.importWorkflow);
  const toggleSandbox = useWorkflowStore((state) => state.toggleSandbox);

  const [validationMsg, setValidationMsg] = useState(null);
  const fileInputRef = useRef(null);

  const handleValidate = () => {
    const hasErrors = validateWorkflow();
    if (hasErrors) {
      setValidationMsg({ type: 'error', text: 'Workflow has errors!' });
    } else {
      setValidationMsg({ type: 'success', text: 'Workflow is valid!' });
    }
    setTimeout(() => setValidationMsg(null), 3000);
  };

  const handleExport = () => {
    const payload = JSON.stringify({ workflowName, nodes, edges }, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    
    // Replace spaces with underscores for a clean filename
    const cleanName = workflowName ? workflowName.trim().replace(/\s+/g, '_') : 'workflow';
    a.download = `${cleanName}.json`;
    
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target.result);
        if (json.nodes && json.edges) {
          importWorkflow(json.nodes, json.edges, json.workflowName);
          setValidationMsg({ type: 'success', text: 'Workflow imported successfully!' });
        } else {
          setValidationMsg({ type: 'error', text: 'Invalid JSON format. Missing nodes or edges.' });
        }
      } catch (err) {
        setValidationMsg({ type: 'error', text: 'Failed to parse JSON file.' });
      }
      setTimeout(() => setValidationMsg(null), 3000);
    };
    reader.readAsText(file);
    // Reset input so the same file can be selected again
    e.target.value = null;
  };

  const layoutDirection = useWorkflowStore((state) => state.layoutDirection);
  const toggleLayoutDirection = useWorkflowStore((state) => state.toggleLayoutDirection);

  const handleLayoutToggle = () => {
    toggleLayoutDirection();
    setTimeout(() => {
      applyLayout();
    }, 0); // ensure state is updated before applying layout
  };

  return (
    <div className="h-14 border-b border-gray-200 bg-white flex items-center px-6 justify-between shadow-sm z-20 relative">
      <div className="flex items-center">
        <div className="w-8 h-8 bg-blue-600 rounded-md flex items-center justify-center mr-3 shadow-sm">
          <span className="text-white font-bold text-lg">H</span>
        </div>
        <h1 className="text-xl font-bold text-gray-800 tracking-tight">HR Workflow Designer</h1>
      </div>
      
      <div className="flex items-center space-x-2">
        <button
          onClick={handleExport}
          className="flex items-center px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 transition-colors"
          title="Export Workflow"
        >
          <Download size={16} className="mr-1.5" />
          Export
        </button>
        
        <input 
          type="file" 
          accept=".json" 
          ref={fileInputRef} 
          style={{ display: 'none' }} 
          onChange={handleFileChange} 
        />
        <button
          onClick={handleImportClick}
          className="flex items-center px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 transition-colors"
          title="Import Workflow"
        >
          <Upload size={16} className="mr-1.5" />
          Import
        </button>

        <div className="w-px h-6 bg-gray-300 mx-1"></div>

        <button
          onClick={handleLayoutToggle}
          className="flex items-center px-3 py-1.5 text-sm font-medium text-purple-700 bg-purple-50 border border-purple-200 rounded-md shadow-sm hover:bg-purple-100 transition-colors"
        >
          <Wand2 size={16} className="mr-1.5" />
          {layoutDirection === 'LR' ? 'Switch to Vertical' : 'Switch to Horizontal'}
        </button>
        <button
          onClick={applyLayout}
          className="flex items-center px-3 py-1.5 text-sm font-medium text-purple-700 bg-purple-50 border border-purple-200 rounded-md shadow-sm hover:bg-purple-100 transition-colors"
        >
          <Wand2 size={16} className="mr-1.5" />
          Auto Layout
        </button>
        <button
          onClick={handleValidate}
          className="flex items-center px-3 py-1.5 text-sm font-medium text-green-700 bg-green-50 border border-green-200 rounded-md shadow-sm hover:bg-green-100 transition-colors"
        >
          <CheckCircle size={16} className="mr-1.5" />
          Validate
        </button>
        <button
          onClick={toggleSandbox}
          className="flex items-center px-3 py-1.5 text-sm font-medium text-blue-700 bg-blue-50 border border-blue-200 rounded-md shadow-sm hover:bg-blue-100 transition-colors"
        >
          <PlayCircle size={16} className="mr-1.5" />
          Sandbox
        </button>

        <div className="w-px h-6 bg-gray-300 mx-1"></div>
        <button
          onClick={undo}
          disabled={!canUndo}
          className="flex items-center px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <Undo2 size={16} className="mr-1.5" />
          Undo
        </button>
        <button
          onClick={redo}
          disabled={!canRedo}
          className="flex items-center px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <Redo2 size={16} className="mr-1.5" />
          Redo
        </button>
        <div className="w-px h-6 bg-gray-300 mx-1"></div>
        <button
          onClick={deleteSelected}
          className="flex items-center px-3 py-1.5 text-sm font-medium text-red-600 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-red-50 transition-colors"
        >
          <Trash2 size={16} className="mr-1.5" />
          Delete
        </button>
      </div>

      {/* Floating Validation Toast */}
      {validationMsg && (
        <div className={`fixed bottom-10 left-1/2 transform -translate-x-1/2 z-50 flex items-center px-4 py-2 rounded-full shadow-lg border ${
          validationMsg.type === 'error' ? 'bg-red-100 text-red-800 border-red-300' : 'bg-green-100 text-green-800 border-green-300'
        }`}>
          {validationMsg.type === 'error' ? <AlertTriangle size={16} className="mr-2" /> : <CheckCircle size={16} className="mr-2" />}
          <span className="text-sm font-semibold tracking-wide">{validationMsg.text}</span>
        </div>
      )}
    </div>
  );
};

export default Toolbar;
