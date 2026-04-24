// Simulated network latency
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const fetchAutomations = async () => {
  await delay(800); // Simulate 800ms loading time
  return [
    { id: 'send_email', label: 'Send Email', params: ['to', 'subject'] },
    { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
    { id: 'trigger_webhook', label: 'Trigger Webhook', params: ['url', 'payload'] },
    { id: 'slack_message', label: 'Send Slack Message', params: ['channel', 'message'] }
  ];
};

export const simulateWorkflow = async (workflowJson) => {
  await delay(1200); // Simulate heavy processing time
  const { nodes, edges } = workflowJson;

  const logs = [];
  let step = 1;

  if (!nodes || nodes.length === 0) {
    logs.push({ step, nodeType: 'System', label: 'Initialization', status: 'Failed', message: 'No nodes found in workflow.' });
    return logs;
  }

  // Find start node
  const startNode = nodes.find(n => n.type === 'start');
  if (!startNode) {
    logs.push({ step, nodeType: 'System', label: 'Validation', status: 'Failed', message: 'Missing Start Node.' });
    return logs;
  }

  logs.push({ 
    step: step++, 
    nodeType: 'Start', 
    label: startNode.data.title || startNode.data.label || 'Start', 
    status: 'Success', 
    message: 'Workflow initiated successfully.' 
  });

  // Simple linear traversal using edges
  let currentNode = startNode;
  const visited = new Set([currentNode.id]);

  while (currentNode) {
    // Find outgoing edge
    const outgoingEdge = edges.find(e => e.source === currentNode.id);
    
    if (!outgoingEdge) {
      if (currentNode.type !== 'end') {
        logs.push({
          step: step++,
          nodeType: currentNode.type,
          label: currentNode.data.title || currentNode.data.label || 'Node',
          status: 'Warning',
          message: 'Workflow stopped abruptly. Node has no outgoing connections.'
        });
      }
      break;
    }

    const nextNode = nodes.find(n => n.id === outgoingEdge.target);
    
    if (!nextNode) break;

    if (visited.has(nextNode.id)) {
      logs.push({
        step: step++,
        nodeType: 'System',
        label: 'Cycle Detected',
        status: 'Failed',
        message: 'Infinite loop detected. Simulation aborted.'
      });
      break;
    }

    visited.add(nextNode.id);
    currentNode = nextNode;

    // Generate log based on node type
    let status = 'Success';
    let message = '';

    if (currentNode.type === 'task') {
      message = `Assigned task to ${currentNode.data.assignee || 'Unassigned'}. Due: ${currentNode.data.dueDate || 'No date'}.`;
    } else if (currentNode.type === 'approval') {
      message = `Sent approval request to ${currentNode.data.approverRole || 'Unassigned Role'}.`;
    } else if (currentNode.type === 'automated') {
      message = `Executed automated action: ${currentNode.data.action || 'Unknown Action'}.`;
    } else if (currentNode.type === 'end') {
      message = `Workflow completed: ${currentNode.data.endMessage || 'End reached.'}`;
    }

    logs.push({
      step: step++,
      nodeType: currentNode.type,
      label: currentNode.data.title || currentNode.data.label || 'Node',
      status,
      message
    });
  }

  return logs;
};
