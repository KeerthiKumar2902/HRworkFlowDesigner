import React, { memo } from 'react';
import { Handle, Position } from 'reactflow';
import { Square, AlertCircle } from 'lucide-react';
import useWorkflowStore from '../store/workflowStore';

const EndNode = ({ data }) => {
  const layoutDirection = useWorkflowStore((state) => state.layoutDirection);
  const targetPosition = layoutDirection === 'LR' ? Position.Left : Position.Top;

  return (
    <div className={`flex items-center px-4 py-2 shadow-md rounded-md bg-gray-50 min-w-[120px] relative ${data?.error ? 'border-2 border-red-500' : 'border border-gray-400'}`}>
      {data?.error && <AlertCircle size={16} className="absolute -top-2 -right-2 text-red-500 bg-white rounded-full z-10" />}
      
      <Handle 
        type="target" 
        position={targetPosition} 
        className="!w-2.5 !h-2.5 !bg-gray-500 hover:!scale-150 transition-transform border-2 border-white" 
      />
      
      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-200 mr-2 shrink-0">
        <Square size={14} className="text-gray-700" fill="currentColor" />
      </div>
      <div className="font-semibold text-gray-900 text-sm truncate flex-1 min-w-0">
        {data?.title || data?.label || 'End'}
      </div>
    </div>
  );
};

export default memo(EndNode);
