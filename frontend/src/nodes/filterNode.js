import { Position } from 'reactflow';
import BaseNode from './BaseNode';
import useStore from '../store';

export const FilterNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-input` },
    { type: 'source', position: Position.Right, id: `${id}-output`, top: '40%' },
    { type: 'source', position: Position.Right, id: `${id}-rejected`, top: '70%' },
  ];

  return (
    <BaseNode label="Filter" icon="🔍" accentColor="#ef4444" handles={handles}>
      <div style={{ position: 'relative' }}>
        <div className="handle-label handle-label-right" style={{ top: '-6px' }}>pass</div>
        <div className="handle-label handle-label-right" style={{ top: '16px' }}>reject</div>
      </div>
      <div className="node-field">
        <label className="node-field-label">Condition</label>
        <select
          className="node-field-select"
          value={data?.condition || 'contains'}
          onChange={(e) => updateNodeField(id, 'condition', e.target.value)}
        >
          <option value="contains">Contains</option>
          <option value="not_contains">Does Not Contain</option>
          <option value="starts_with">Starts With</option>
          <option value="ends_with">Ends With</option>
          <option value="regex">Regex Match</option>
          <option value="length_gt">Length Greater Than</option>
        </select>
      </div>
      <div className="node-field">
        <label className="node-field-label">Value</label>
        <input
          className="node-field-input"
          type="text"
          value={data?.value || ''}
          onChange={(e) => updateNodeField(id, 'value', e.target.value)}
          placeholder="Enter filter value..."
        />
      </div>
    </BaseNode>
  );
};
