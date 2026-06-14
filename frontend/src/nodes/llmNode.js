import { Position } from 'reactflow';
import BaseNode from './BaseNode';

export const LLMNode = ({ id }) => {
  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-system`, top: '33%' },
    { type: 'target', position: Position.Left, id: `${id}-prompt`, top: '66%' },
    { type: 'source', position: Position.Right, id: `${id}-response` },
  ];

  return (
    <BaseNode label="LLM" icon="🧠" accentColor="#f59e0b" handles={handles}>
      <div style={{ position: 'relative' }}>
        <div className="handle-label handle-label-left" style={{ top: '-2px' }}>system</div>
        <div className="handle-label handle-label-left" style={{ top: '22px' }}>prompt</div>
        <div className="handle-label handle-label-right" style={{ top: '10px' }}>response</div>
        <div className="node-info" style={{ border: 'none', padding: '32px 0 4px', color: '#94a3b8', fontSize: '11px' }}>
          This node processes inputs through a Large Language Model.
        </div>
      </div>
    </BaseNode>
  );
};
