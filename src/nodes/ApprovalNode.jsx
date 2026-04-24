import React, { memo, useState } from 'react';
import { Handle, Position } from 'reactflow';
import { UserCheck, AlertCircle, ChevronDown, ChevronUp } from 'lucide-react';
import useWorkflowStore from '../store/workflowStore';

const ApprovalNode = ({ data }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const layoutDirection = useWorkflowStore((state) => state.layoutDirection);
  
  const targetPosition = layoutDirection === 'LR' ? Position.Left : Position.Top;
  const sourcePosition = layoutDirection === 'LR' ? Position.Right : Position.Bottom;

  return (
    <div className={`flex flex-col shadow-md rounded-md bg-amber-50 min-w-[160px] relative ${data?.error ? 'border-2 border-red-500' : 'border border-amber-400'}`}>
      {data?.error && <AlertCircle size={16} className="absolute -top-2 -right-2 text-red-500 bg-white rounded-full z-10" />}
      
      <Handle 
        type="target" 
        position={targetPosition} 
        className="!w-2.5 !h-2.5 !bg-amber-500 hover:!scale-150 transition-transform border-2 border-white" 
      />
      
      <div className="flex items-center px-4 py-2">
        <div className="flex items-center justify-center w-8 h-8 rounded-md bg-amber-100 mr-3 shrink-0">
          <UserCheck size={16} className="text-amber-600" />
        </div>
        <div className="flex flex-col flex-1 min-w-0">
          <span className="font-semibold text-amber-900 text-sm truncate">{data?.title || data?.label || 'Approval'}</span>
        </div>
        <button 
          onClick={() => setIsExpanded(!isExpanded)} 
          className="ml-2 text-amber-600 hover:bg-amber-200 p-1 rounded transition-colors nodrag"
        >
          {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
      </div>

      {isExpanded && (
        <div className="px-4 pb-3 pt-2 border-t border-amber-200 text-xs text-amber-900 bg-amber-50/50 rounded-b-md">
          <div className="flex justify-between items-center mb-1.5">
            <span className="font-semibold opacity-80 mr-2">Role:</span>
            <span className="truncate max-w-[90px]" title={data?.approverRole}>{data?.approverRole || 'Unassigned'}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="font-semibold opacity-80 mr-2">Threshold:</span>
            <span className="truncate max-w-[90px]" title={data?.threshold}>{data?.threshold || 'None'}</span>
          </div>
        </div>
      )}

      <Handle 
        type="source" 
        position={sourcePosition} 
        className="!w-2.5 !h-2.5 !bg-amber-500 hover:!scale-150 transition-transform border-2 border-white" 
      />
    </div>
  );
};

export default memo(ApprovalNode);
