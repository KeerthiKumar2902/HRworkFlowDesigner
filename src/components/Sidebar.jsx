import React from 'react';
import { Play, FileText, UserCheck, Settings, Square, Copy, Trash2 } from 'lucide-react';
import useWorkflowStore from '../store/workflowStore';

const Sidebar = () => {
  const nodeTemplates = useWorkflowStore((state) => state.nodeTemplates);
  const deleteNodeTemplate = useWorkflowStore((state) => state.deleteNodeTemplate);
  const workflowName = useWorkflowStore((state) => state.workflowName);
  const setWorkflowName = useWorkflowStore((state) => state.setWorkflowName);

  const onDragStart = (event, nodeType, label, templateData = null) => {
    event.dataTransfer.setData('application/reactflow/type', nodeType);
    event.dataTransfer.setData('application/reactflow/label', label);
    if (templateData) {
      event.dataTransfer.setData('application/reactflow/template', JSON.stringify(templateData));
    }
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className="w-64 bg-white border-r border-gray-200 h-full p-4 flex flex-col shadow-sm z-10 overflow-y-auto">
      <div className="mb-6">
        <input
          type="text"
          value={workflowName}
          onChange={(e) => setWorkflowName(e.target.value)}
          className="text-lg font-bold text-gray-800 tracking-tight bg-transparent border-b border-transparent hover:border-gray-300 focus:border-blue-500 focus:bg-white focus:outline-none transition-all w-full mb-4 px-1 py-1"
          placeholder="Workflow Name"
        />
        <h2 className="text-sm font-bold text-gray-800 tracking-tight uppercase">Nodes</h2>
        <p className="text-xs text-gray-500 mt-1">Drag and drop to canvas</p>
      </div>

      <div className="flex flex-col gap-3">
        {/* Start Node Item */}
        <div 
          className="flex items-center p-3 bg-green-50 border border-green-200 rounded-md cursor-grab hover:bg-green-100 transition-colors shadow-sm"
          onDragStart={(event) => onDragStart(event, 'start', 'Start')}
          draggable
        >
          <Play size={18} className="text-green-600 mr-3" />
          <span className="text-green-900 font-medium text-sm">Start Node</span>
        </div>

        {/* Task Node Item */}
        <div 
          className="flex items-center p-3 bg-blue-50 border border-blue-200 rounded-md cursor-grab hover:bg-blue-100 transition-colors shadow-sm"
          onDragStart={(event) => onDragStart(event, 'task', 'Task')}
          draggable
        >
          <FileText size={18} className="text-blue-600 mr-3" />
          <span className="text-blue-900 font-medium text-sm">Task Node</span>
        </div>

        {/* Approval Node Item */}
        <div 
          className="flex items-center p-3 bg-amber-50 border border-amber-200 rounded-md cursor-grab hover:bg-amber-100 transition-colors shadow-sm"
          onDragStart={(event) => onDragStart(event, 'approval', 'Approval')}
          draggable
        >
          <UserCheck size={18} className="text-amber-600 mr-3" />
          <span className="text-amber-900 font-medium text-sm">Approval Node</span>
        </div>

        {/* Automated Node Item */}
        <div 
          className="flex items-center p-3 bg-purple-50 border border-purple-200 rounded-md cursor-grab hover:bg-purple-100 transition-colors shadow-sm"
          onDragStart={(event) => onDragStart(event, 'automated', 'Automated Action')}
          draggable
        >
          <Settings size={18} className="text-purple-600 mr-3" />
          <span className="text-purple-900 font-medium text-sm">Automated Node</span>
        </div>

        {/* End Node Item */}
        <div 
          className="flex items-center p-3 bg-gray-50 border border-gray-200 rounded-md cursor-grab hover:bg-gray-100 transition-colors shadow-sm"
          onDragStart={(event) => onDragStart(event, 'end', 'End')}
          draggable
        >
          <Square size={16} className="text-gray-600 mr-3" fill="currentColor" />
          <span className="text-gray-800 font-medium text-sm">End Node</span>
        </div>
      </div>

      {nodeTemplates.length > 0 && (
        <div className="mt-8">
          <div className="mb-4 pb-2 border-b border-gray-100">
            <h2 className="text-sm font-bold text-gray-700 tracking-tight uppercase">Saved Templates</h2>
          </div>
          <div className="flex flex-col gap-3">
            {nodeTemplates.map((template, index) => (
              <div 
                key={template.id}
                className="flex items-center justify-between p-3 bg-indigo-50 border border-indigo-200 rounded-md cursor-grab hover:bg-indigo-100 transition-colors shadow-sm"
                onDragStart={(event) => onDragStart(event, template.type, template.title || template.label || 'Template', template)}
                draggable
              >
                <div className="flex items-center overflow-hidden">
                  <Copy size={16} className="text-indigo-600 mr-3 shrink-0" />
                  <span className="text-indigo-900 font-medium text-sm truncate pr-2">{template.title || template.label || 'Template Node'}</span>
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); deleteNodeTemplate(index); }}
                  className="text-indigo-400 hover:text-red-500 transition-colors p-1 rounded-md shrink-0 focus:outline-none"
                  title="Delete Template"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
