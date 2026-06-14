import { Position } from 'reactflow';
import BaseNode from './BaseNode';
import useStore from '../store';

export const APINode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-input` },
    { type: 'source', position: Position.Right, id: `${id}-response`, top: '40%' },
    { type: 'source', position: Position.Right, id: `${id}-error`, top: '70%' },
  ];

  return (
    <BaseNode label="API Call" icon="🌐" accentColor="#14b8a6" handles={handles}>
      <div style={{ position: 'relative' }}>
        <div className="handle-label handle-label-right" style={{ top: '-6px' }}>response</div>
        <div className="handle-label handle-label-right" style={{ top: '16px' }}>error</div>
      </div>
      <div className="node-field">
        <label className="node-field-label">Method</label>
        <select
          className="node-field-select"
          value={data?.method || 'GET'}
          onChange={(e) => updateNodeField(id, 'method', e.target.value)}
        >
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
          <option value="PATCH">PATCH</option>
        </select>
      </div>
      <div className="node-field">
        <label className="node-field-label">URL</label>
        <input
          className="node-field-input"
          type="text"
          value={data?.url || ''}
          onChange={(e) => updateNodeField(id, 'url', e.target.value)}
          placeholder="https://api.example.com/endpoint"
        />
      </div>
    </BaseNode>
  );
};
