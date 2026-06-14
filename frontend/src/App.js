import { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import 'reactflow/dist/style.css';

import useStore from './store';
import Toolbar from './toolbar';
import SubmitButton from './submit';

import { InputNode } from './nodes/inputNode';
import { OutputNode } from './nodes/outputNode';
import { LLMNode } from './nodes/llmNode';
import { TextNode } from './nodes/textNode';
import { TransformerNode } from './nodes/transformerNode';
import { MergerNode } from './nodes/mergerNode';
import { FilterNode } from './nodes/filterNode';
import { APINode } from './nodes/apiNode';
import { ConditionalNode } from './nodes/conditionalNode';

const nodeTypes = {
  customInput: InputNode,
  customOutput: OutputNode,
  llm: LLMNode,
  text: TextNode,
  transformer: TransformerNode,
  merger: MergerNode,
  filter: FilterNode,
  api: APINode,
  conditional: ConditionalNode,
};

const defaultNodeData = {
  customInput: { inputName: 'input_0', inputType: 'Text' },
  customOutput: { outputName: 'output_0', outputType: 'Text' },
  llm: {},
  text: { text: '{{input}}' },
  transformer: { operation: 'uppercase' },
  merger: { strategy: 'concatenate' },
  filter: { condition: 'contains', value: '' },
  api: { url: 'https://api.example.com', method: 'GET' },
  conditional: { field: '', operator: 'equals', value: '' },
};

const gridSize = 20;
const proOptions = { hideAttribution: true };

function App() {
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);

  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);
  const onNodesChange = useStore((state) => state.onNodesChange);
  const onEdgesChange = useStore((state) => state.onEdgesChange);
  const onConnect = useStore((state) => state.onConnect);
  const addNode = useStore((state) => state.addNode);
  const getNextNodeId = useStore((state) => state.getNextNodeId);

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow');
      if (!type || !reactFlowInstance) return;

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const nodeId = getNextNodeId();
      const newNode = {
        id: nodeId,
        type,
        position,
        data: { ...defaultNodeData[type], id: nodeId },
      };

      addNode(newNode);
    },
    [reactFlowInstance, addNode, getNextNodeId]
  );

  return (
    <div className="app-container">
      <Toolbar />
      <div className="canvas-container">
        <div className="canvas-wrapper" ref={reactFlowWrapper}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onDrop={onDrop}
            onDragOver={onDragOver}
            onInit={setReactFlowInstance}
            nodeTypes={nodeTypes}
            proOptions={proOptions}
            snapToGrid
            snapGrid={[gridSize, gridSize]}
            fitView
            defaultEdgeOptions={{
              type: 'smoothstep',
              animated: true,
              style: { stroke: '#6366f1', strokeWidth: 2 },
            }}
          >
            <Background color="#334155" gap={gridSize} size={1} variant="dots" />
            <Controls className="flow-controls" />
            <MiniMap
              nodeColor={(node) => {
                const colorMap = {
                  customInput: '#6366f1',
                  customOutput: '#8b5cf6',
                  llm: '#f59e0b',
                  text: '#10b981',
                  transformer: '#3b82f6',
                  merger: '#ec4899',
                  filter: '#ef4444',
                  api: '#14b8a6',
                  conditional: '#f97316',
                };
                return colorMap[node.type] || '#64748b';
              }}
              maskColor="rgba(15, 23, 42, 0.8)"
              style={{ backgroundColor: '#1e293b' }}
            />
          </ReactFlow>
        </div>
        <SubmitButton />
      </div>
    </div>
  );
}

export default App;
