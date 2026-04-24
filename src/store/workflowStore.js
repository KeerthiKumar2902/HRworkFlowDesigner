import { create } from 'zustand';
import { addEdge, applyNodeChanges, applyEdgeChanges } from 'reactflow';
import { getLayoutedElements } from '../utils/layoutUtils';

const useWorkflowStore = create((set, get) => ({
  workflowName: 'Untitled_Workflow',
  nodeTemplates: [],
  nodes: [],
  edges: [],
  history: [
    { nodes: [], edges: [] } // Initial state snapshot
  ],
  historyIndex: 0,
  selectedNodeId: null,
  isSandboxOpen: false,
  layoutDirection: 'LR',

  setWorkflowName: (name) => set({ workflowName: name }),

  toggleLayoutDirection: () => set((state) => {
    const newDir = state.layoutDirection === 'LR' ? 'TB' : 'LR';
    const targetPos = newDir === 'LR' ? 'left' : 'top';
    const sourcePos = newDir === 'LR' ? 'right' : 'bottom';
    
    return { 
      layoutDirection: newDir,
      nodes: state.nodes.map(node => ({
        ...node,
        targetPosition: targetPos,
        sourcePosition: sourcePos
      }))
    };
  }),

  saveNodeTemplate: (nodeData) => {
    set((state) => ({
      nodeTemplates: [...state.nodeTemplates, { ...nodeData, id: `template-${Date.now()}` }]
    }));
  },

  deleteNodeTemplate: (index) => {
    set((state) => ({
      nodeTemplates: state.nodeTemplates.filter((_, i) => i !== index)
    }));
  },

  logNodeEdit: (id) => {
    set((state) => ({
      nodes: state.nodes.map((node) => {
        if (node.id === id) {
          const newHistory = [...(node.data.editHistory || []), new Date().toLocaleTimeString()];
          return { ...node, data: { ...node.data, editHistory: newHistory } };
        }
        return node;
      })
    }));
  },

  toggleSandbox: () => {
    set((state) => ({ isSandboxOpen: !state.isSandboxOpen }));
  },

  importWorkflow: (importedNodes, importedEdges, importedName) => {
    set({
      workflowName: importedName || 'Untitled_Workflow',
      nodes: importedNodes,
      edges: importedEdges,
      history: [{ nodes: importedNodes, edges: importedEdges }],
      historyIndex: 0,
      selectedNodeId: null,
      isSandboxOpen: false,
    });
  },

  setSelectedNodeId: (id) => {
    set({ selectedNodeId: id });
  },

  updateNodeData: (id, newData) => {
    set((state) => ({
      nodes: state.nodes.map((node) => {
        if (node.id === id) {
          // Clear error flag when node is modified
          return { ...node, data: { ...node.data, ...newData, error: false } };
        }
        return node;
      }),
    }));
  },

  applyLayout: () => {
    const { nodes, edges, takeSnapshot, layoutDirection } = get();
    const { layoutedNodes, layoutedEdges } = getLayoutedElements(nodes, edges, layoutDirection);
    
    set({
      nodes: layoutedNodes,
      edges: layoutedEdges,
    });
    takeSnapshot();
  },

  validateWorkflow: () => {
    const { nodes, edges, takeSnapshot } = get();
    let hasErrors = false;

    // Reset errors first
    let validatedNodes = nodes.map(n => ({ ...n, data: { ...n.data, error: false } }));

    const startNodes = validatedNodes.filter(n => n.type === 'start');
    
    // Rule 1: Missing Start Node
    if (startNodes.length === 0) {
      validatedNodes = validatedNodes.map(n => ({ ...n, data: { ...n.data, error: true } }));
      hasErrors = true;
    } else {
      // Build adjacency list for DFS cycle detection and connection checks
      const incomingEdgesCount = {};
      const outgoingEdgesCount = {};
      const adjList = {};

      validatedNodes.forEach(n => {
        incomingEdgesCount[n.id] = 0;
        outgoingEdgesCount[n.id] = 0;
        adjList[n.id] = [];
      });

      edges.forEach(e => {
        if (outgoingEdgesCount[e.source] !== undefined) {
          outgoingEdgesCount[e.source]++;
          adjList[e.source].push(e.target);
        }
        if (incomingEdgesCount[e.target] !== undefined) {
          incomingEdgesCount[e.target]++;
        }
      });

      // Rule 2: Connection Checks
      validatedNodes.forEach(node => {
        if (node.type !== 'start' && incomingEdgesCount[node.id] === 0) {
          node.data.error = true;
          hasErrors = true;
        }
        if (node.type !== 'end' && outgoingEdgesCount[node.id] === 0) {
          node.data.error = true;
          hasErrors = true;
        }
      });

      // Rule 3: Cycle Detection (DFS)
      const visited = new Set();
      const recStack = new Set();

      const dfs = (nodeId) => {
        if (!visited.has(nodeId)) {
          visited.add(nodeId);
          recStack.add(nodeId);

          const neighbors = adjList[nodeId] || [];
          for (let neighbor of neighbors) {
            if (!visited.has(neighbor) && dfs(neighbor)) {
              return true;
            } else if (recStack.has(neighbor)) {
              // Cycle detected! Mark both nodes in the cycle just to be safe
              const nIdx = validatedNodes.findIndex(n => n.id === neighbor);
              const currIdx = validatedNodes.findIndex(n => n.id === nodeId);
              if (nIdx > -1) validatedNodes[nIdx].data.error = true;
              if (currIdx > -1) validatedNodes[currIdx].data.error = true;
              hasErrors = true;
              return true;
            }
          }
        }
        recStack.delete(nodeId);
        return false;
      };

      validatedNodes.forEach(node => {
        if (!visited.has(node.id)) {
          dfs(node.id);
        }
      });
    }

    set({ nodes: validatedNodes });
    takeSnapshot();
    return hasErrors;
  },

  // Helper to save a snapshot of current state into history BEFORE changing it
  takeSnapshot: () => {
    set((state) => {
      const newHistory = state.history.slice(0, state.historyIndex + 1);
      newHistory.push({ nodes: state.nodes, edges: state.edges });
      return {
        history: newHistory,
        historyIndex: newHistory.length - 1,
      };
    });
  },

  onNodesChange: (changes) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    });
  },

  onEdgesChange: (changes) => {
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
  },

  onConnect: (connection) => {
    get().takeSnapshot();
    set((state) => ({
      edges: addEdge(connection, state.edges),
    }));
  },

  addNode: (node) => {
    get().takeSnapshot();
    const currentDir = get().layoutDirection;
    const targetPos = currentDir === 'LR' ? 'left' : 'top';
    const sourcePos = currentDir === 'LR' ? 'right' : 'bottom';
    
    const newNode = {
      ...node,
      targetPosition: targetPos,
      sourcePosition: sourcePos
    };

    set({
      nodes: [...get().nodes, newNode],
    });
  },

  deleteSelected: () => {
    const { nodes, edges } = get();
    const hasSelected = nodes.some(n => n.selected) || edges.some(e => e.selected);
    
    if (hasSelected) {
      get().takeSnapshot();
      set({
        nodes: nodes.filter(n => !n.selected),
        edges: edges.filter(e => !e.selected),
      });
    }
  },

  undo: () => {
    const { history, historyIndex } = get();
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      const previousState = history[newIndex];
      set({
        nodes: previousState.nodes,
        edges: previousState.edges,
        historyIndex: newIndex,
      });
    }
  },

  redo: () => {
    const { history, historyIndex } = get();
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      const nextState = history[newIndex];
      set({
        nodes: nextState.nodes,
        edges: nextState.edges,
        historyIndex: newIndex,
      });
    }
  },

  canUndo: () => get().historyIndex > 0,
  canRedo: () => get().historyIndex < get().history.length - 1,
}));

export default useWorkflowStore;
