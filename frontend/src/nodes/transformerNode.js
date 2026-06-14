import { Position } from 'reactflow';
import BaseNode from './BaseNode';
import useStore from '../store';

export const TransformerNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-input` },
    { type: 'source', position: Position.Right, id: `${id}-output` },
  ];

  return (
    <BaseNode label="Transform" icon="⚙️" accentColor="#3b82f6" handles={handles}>
      <div className="node-field">
        <label className="node-field-label">Operation</label>
        <select
          className="node-field-select"
          value={data?.operation || 'uppercase'}
          onChange={(e) => updateNodeField(id, 'operation', e.target.value)}
        >
          <option value="uppercase">Uppercase</option>
          <option value="lowercase">Lowercase</option>
          <option value="trim">Trim Whitespace</option>
          <option value="reverse">Reverse</option>
          <option value="capitalize">Capitalize</option>
          <option value="snake_case">Snake Case</option>
          <option value="camel_case">Camel Case</option>
        </select>
      </div>
    </BaseNode>
  );
};
