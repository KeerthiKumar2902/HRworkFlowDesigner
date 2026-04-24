import React, { memo, useState } from 'react';
import { Handle, Position } from 'reactflow';
import { Settings, AlertCircle, ChevronDown, ChevronUp } from 'lucide-react';
import useWorkflowStore from '../store/workflowStore';

const AutomatedNode = ({ data }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const layoutDirection = useWorkflowStore((state) => state.layoutDirection);
  
  const targetPosition = layoutDirection === 'LR' ? Position.Left : Position.Top;
  const sourcePosition = layoutDirection === 'LR' ? Position.Right : Position.Bottom;

  return (
    <div className={`flex flex-col shadow-md rounded-md bg-purple-50 min-w-[160px] relative ${data?.error ? 'border-2 border-red-500' : 'border border-purple-400'}`}>
      {data?.error && <AlertCircle size={16} className="absolute -top-2 -right-2 text-red-500 bg-white rounded-full z-10" />}
      
      <Handle 
        type="target" 
        position={targetPosition} 
        className="!w-2.5 !h-2.5 !bg-purple-500 hover:!scale-150 transition-transform border-2 border-white" 
      />
      
      <div className="flex items-center px-4 py-2">
        <div className="flex items-center justify-center w-8 h-8 rounded-md bg-purple-100 mr-3 shrink-0">
          <Settings size={16} className="text-purple-600" />
        </div>
        <div className="flex flex-col flex-1 min-w-0">
          <span className="font-semibold text-purple-900 text-sm truncate">{data?.title || data?.label || 'Automated Action'}</span>
        </div>
        <button 
          onClick={() => setIsExpanded(!isExpanded)} 
          className="ml-2 text-purple-600 hover:bg-purple-200 p-1 rounded transition-colors nodrag"
        >
          {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
      </div>

      {isExpanded && (
        <div className="px-4 pb-3 pt-2 border-t border-purple-200 text-xs text-purple-900 bg-purple-50/50 rounded-b-md">
          <div className="flex justify-between items-center">
            <span className="font-semibold opacity-80 mr-2">Action:</span>
            <span className="truncate max-w-[100px]" title={data?.action}>{data?.action || 'Unassigned'}</span>
          </div>
        </div>
      )}

      <Handle 
        type="source" 
        position={sourcePosition} 
        className="!w-2.5 !h-2.5 !bg-purple-500 hover:!scale-150 transition-transform border-2 border-white" 
      />
    </div>
  );
};

export default memo(AutomatedNode);
