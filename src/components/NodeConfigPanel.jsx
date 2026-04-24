import React, { useEffect, useState } from 'react';
import { X, Plus, Trash2, Loader2 } from 'lucide-react';
import useWorkflowStore from '../store/workflowStore';
import { fetchAutomations } from '../api/mockApi';

const NodeConfigPanel = () => {
  const selectedNodeId = useWorkflowStore((state) => state.selectedNodeId);
  const setSelectedNodeId = useWorkflowStore((state) => state.setSelectedNodeId);
  const nodes = useWorkflowStore((state) => state.nodes);
  const updateNodeData = useWorkflowStore((state) => state.updateNodeData);
  const logNodeEdit = useWorkflowStore((state) => state.logNodeEdit);
  const saveNodeTemplate = useWorkflowStore((state) => state.saveNodeTemplate);

  const selectedNode = nodes.find((n) => n.id === selectedNodeId);

  const [automations, setAutomations] = useState([]);
  const [loadingAutomations, setLoadingAutomations] = useState(false);

  useEffect(() => {
    // Fetch automations if we open the automated node config
    if (selectedNode?.type === 'automated' && automations.length === 0) {
      setLoadingAutomations(true);
      fetchAutomations().then((data) => {
        setAutomations(data);
        setLoadingAutomations(false);
      });
    }
  }, [selectedNode?.type]);

  if (!selectedNode) return null;

  const { type, data } = selectedNode;

  const handleChange = (key, value) => {
    updateNodeData(selectedNodeId, { [key]: value });
  };

  const handleBlur = () => {
    logNodeEdit(selectedNodeId);
    takeSnapshot();
  };

  const handleClose = () => {
    setSelectedNodeId(null);
  };

  const handleSaveTemplate = () => {
    saveNodeTemplate({ ...data, type });
  };

  // Metadata helper for StartNode
  const handleAddMetadata = () => {
    const meta = data.metadata || [];
    handleChange('metadata', [...meta, { key: '', value: '' }]);
  };

  const handleUpdateMetadata = (index, field, value) => {
    const meta = [...(data.metadata || [])];
    meta[index][field] = value;
    handleChange('metadata', meta);
  };

  const handleRemoveMetadata = (index) => {
    const meta = [...(data.metadata || [])];
    meta.splice(index, 1);
    handleChange('metadata', meta);
    takeSnapshot();
  };

  return (
    <aside className="w-80 bg-white border-l border-gray-200 h-full flex flex-col shadow-lg z-20 transition-all">
      <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50">
        <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider">
          {type} Configuration
        </h2>
        <button
          onClick={handleClose}
          className="text-gray-500 hover:text-gray-800 transition-colors p-1 rounded-md hover:bg-gray-200"
        >
          <X size={18} />
        </button>
      </div>

      <div className="p-4 flex-1 overflow-y-auto space-y-5">
        
        {/* COMMON FIELDS */}
        {type !== 'end' && (
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-gray-600 uppercase">Title</label>
            <input
              type="text"
              value={data.title || ''}
              onChange={(e) => handleChange('title', e.target.value)}
              onBlur={handleBlur}
              className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              placeholder={`Enter ${type} title...`}
            />
          </div>
        )}

        {/* START NODE */}
        {type === 'start' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-semibold text-gray-600 uppercase">Metadata</label>
              <button 
                onClick={handleAddMetadata}
                className="text-xs flex items-center text-blue-600 hover:text-blue-800"
              >
                <Plus size={14} className="mr-0.5" /> Add
              </button>
            </div>
            {(data.metadata || []).map((item, i) => (
              <div key={i} className="flex space-x-2 items-start">
                <input
                  type="text"
                  value={item.key}
                  onChange={(e) => handleUpdateMetadata(i, 'key', e.target.value)}
                  onBlur={handleBlur}
                  placeholder="Key"
                  className="w-1/2 text-xs px-2 py-1.5 border border-gray-300 rounded-md"
                />
                <input
                  type="text"
                  value={item.value}
                  onChange={(e) => handleUpdateMetadata(i, 'value', e.target.value)}
                  onBlur={handleBlur}
                  placeholder="Value"
                  className="w-1/2 text-xs px-2 py-1.5 border border-gray-300 rounded-md"
                />
                <button 
                  onClick={() => handleRemoveMetadata(i)}
                  className="text-red-500 hover:text-red-700 mt-1"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* TASK NODE */}
        {type === 'task' && (
          <>
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-gray-600 uppercase">Description</label>
              <textarea
                value={data.description || ''}
                onChange={(e) => handleChange('description', e.target.value)}
                onBlur={handleBlur}
                rows={3}
                className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                placeholder="Task description..."
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-gray-600 uppercase">Assignee</label>
              <input
                type="text"
                value={data.assignee || ''}
                onChange={(e) => handleChange('assignee', e.target.value)}
                onBlur={handleBlur}
                className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g. jdoe@company.com"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-gray-600 uppercase">Due Date</label>
              <input
                type="date"
                value={data.dueDate || ''}
                onChange={(e) => handleChange('dueDate', e.target.value)}
                onBlur={handleBlur}
                className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </>
        )}

        {/* APPROVAL NODE */}
        {type === 'approval' && (
          <>
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-gray-600 uppercase">Approver Role</label>
              <select
                value={data.approverRole || ''}
                onChange={(e) => {
                  handleChange('approverRole', e.target.value);
                  handleBlur();
                }}
                className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Select a role...</option>
                <option value="Manager">Manager</option>
                <option value="HRBP">HRBP</option>
                <option value="Director">Director</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-gray-600 uppercase">Auto-approve Threshold</label>
              <input
                type="number"
                value={data.threshold || ''}
                onChange={(e) => handleChange('threshold', e.target.value)}
                onBlur={handleBlur}
                className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g. 5 (days)"
              />
            </div>
          </>
        )}

        {/* AUTOMATED NODE */}
        {type === 'automated' && (
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-gray-600 uppercase">Action</label>
            {loadingAutomations ? (
              <div className="flex items-center space-x-2 text-sm text-gray-500 py-2">
                <Loader2 size={16} className="animate-spin text-blue-500" />
                <span>Loading actions...</span>
              </div>
            ) : (
              <select
                value={data.action || ''}
                onChange={(e) => {
                  handleChange('action', e.target.value);
                  handleBlur();
                }}
                className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Select an action...</option>
                {automations.map((auto) => (
                  <option key={auto.id} value={auto.id}>{auto.label}</option>
                ))}
              </select>
            )}
          </div>
        )}

        {/* END NODE */}
        {type === 'end' && (
          <>
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-gray-600 uppercase">End Message</label>
              <input
                type="text"
                value={data.endMessage || ''}
                onChange={(e) => handleChange('endMessage', e.target.value)}
                onBlur={handleBlur}
                className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                placeholder="Workflow completed."
              />
            </div>
            <div className="space-y-1.5 flex items-center mt-4">
              <input
                type="checkbox"
                id="summaryFlag"
                checked={data.summaryFlag || false}
                onChange={(e) => {
                  handleChange('summaryFlag', e.target.checked);
                  handleBlur();
                }}
                className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label htmlFor="summaryFlag" className="ml-2 block text-sm font-semibold text-gray-800">
                Generate Summary Report
              </label>
            </div>
          </>
        )}

        {/* VERSION HISTORY & TEMPLATE ACTION */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <button
            onClick={handleSaveTemplate}
            className="w-full flex justify-center items-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-md shadow-sm transition-colors mb-4"
          >
            <Plus size={16} className="mr-2" />
            Save as Template
          </button>

          {data.editHistory && data.editHistory.length > 0 && (
            <div className="mt-6">
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Version History</h3>
              <ul className="space-y-2">
                {data.editHistory.slice().reverse().map((timestamp, idx) => (
                  <li key={idx} className="text-xs text-gray-600 flex items-center">
                    <span className="w-2 h-2 rounded-full bg-gray-300 mr-2"></span>
                    Edited at {timestamp}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default NodeConfigPanel;
