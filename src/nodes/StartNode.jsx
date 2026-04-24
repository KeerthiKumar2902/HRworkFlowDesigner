import React, { memo, useState } from 'react';
import { Handle, Position } from 'reactflow';
import { Play, AlertCircle, ChevronDown, ChevronUp } from 'lucide-react';
import useWorkflowStore from '../store/workflowStore';

const StartNode = ({ data }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const layoutDirection = useWorkflowStore((state) => state.layoutDirection);
  
  const sourcePosition = layoutDirection === 'LR' ? Position.Right : Position.Bottom;
  const hasMetadata = data?.metadata && data.metadata.length > 0;

  return (
    <div className={`flex flex-col shadow-md rounded-md bg-green-50 min-w-[160px] relative ${data?.error ? 'border-2 border-red-500' : 'border border-green-500'}`}>
      {data?.error && <AlertCircle size={16} className="absolute -top-2 -right-2 text-red-500 bg-white rounded-full z-10" />}
      
      <div className="flex items-center px-4 py-2">
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-green-200 mr-2 shrink-0">
          <Play size={16} className="text-green-700 ml-1" />
        </div>
        <div className="flex flex-col flex-1 min-w-0">
          <span className="font-semibold text-green-900 text-sm truncate">{data?.title || data?.label || 'Start'}</span>
        </div>
        {hasMetadata && (
          <button 
            onClick={() => setIsExpanded(!isExpanded)} 
            className="ml-2 text-green-600 hover:bg-green-200 p-1 rounded transition-colors nodrag"
          >
            {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
        )}
      </div>

      {isExpanded && hasMetadata && (
        <div className="px-4 pb-3 pt-2 border-t border-green-200 text-xs text-green-900 bg-green-50/50 rounded-b-md">
          {data.metadata.map((item, idx) => (
            <div key={idx} className="flex justify-between items-center mb-1">
              <span className="font-semibold opacity-80 mr-2">{item.key || 'Key'}:</span>
              <span className="truncate max-w-[90px]" title={item.value}>{item.value || 'Value'}</span>
            </div>
          ))}
        </div>
      )}

      <Handle 
        type="source" 
        position={sourcePosition} 
        className="!w-2.5 !h-2.5 !bg-green-500 hover:!scale-150 transition-transform border-2 border-white" 
      />
    </div>
  );
};

export default memo(StartNode);
