import { Position } from 'reactflow';
import BaseNode from './BaseNode';
import useStore from '../store';

export const OutputNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-input` },
  ];

  return (
    <BaseNode label="Output" icon="📤" accentColor="#8b5cf6" handles={handles}>
      <div className="node-field">
        <label className="node-field-label">Name</label>
        <input
          className="node-field-input"
          type="text"
          value={data?.outputName || 'output_0'}
          onChange={(e) => updateNodeField(id, 'outputName', e.target.value)}
        />
      </div>
      <div className="node-field">
        <label className="node-field-label">Type</label>
        <select
          className="node-field-select"
          value={data?.outputType || 'Text'}
          onChange={(e) => updateNodeField(id, 'outputType', e.target.value)}
        >
          <option value="Text">Text</option>
          <option value="Image">Image</option>
        </select>
      </div>
    </BaseNode>
  );
};
