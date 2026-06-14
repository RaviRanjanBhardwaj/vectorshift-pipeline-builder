import { Position } from 'reactflow';
import BaseNode from './BaseNode';
import useStore from '../store';

export const ConditionalNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-input` },
    { type: 'source', position: Position.Right, id: `${id}-true`, top: '35%' },
    { type: 'source', position: Position.Right, id: `${id}-false`, top: '70%' },
  ];

  return (
    <BaseNode label="Condition" icon="🔀" accentColor="#f97316" handles={handles}>
      <div style={{ position: 'relative' }}>
        <div className="handle-label handle-label-right" style={{ top: '-6px', color: '#22c55e' }}>✔ true</div>
        <div className="handle-label handle-label-right" style={{ top: '16px', color: '#ef4444' }}>✘ false</div>
      </div>
      <div className="node-field">
        <label className="node-field-label">Field</label>
        <input
          className="node-field-input"
          type="text"
          value={data?.field || ''}
          onChange={(e) => updateNodeField(id, 'field', e.target.value)}
          placeholder="e.g. status, name"
        />
      </div>
      <div className="node-field">
        <label className="node-field-label">Operator</label>
        <select
          className="node-field-select"
          value={data?.operator || 'equals'}
          onChange={(e) => updateNodeField(id, 'operator', e.target.value)}
        >
          <option value="equals">Equals</option>
          <option value="not_equals">Not Equals</option>
          <option value="greater_than">Greater Than</option>
          <option value="less_than">Less Than</option>
          <option value="contains">Contains</option>
          <option value="is_empty">Is Empty</option>
          <option value="is_not_empty">Is Not Empty</option>
        </select>
      </div>
      <div className="node-field">
        <label className="node-field-label">Value</label>
        <input
          className="node-field-input"
          type="text"
          value={data?.value || ''}
          onChange={(e) => updateNodeField(id, 'value', e.target.value)}
          placeholder="Comparison value"
        />
      </div>
    </BaseNode>
  );
};
