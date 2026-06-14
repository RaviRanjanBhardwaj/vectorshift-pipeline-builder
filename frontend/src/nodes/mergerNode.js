import { Position } from 'reactflow';
import BaseNode from './BaseNode';
import useStore from '../store';

export const MergerNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-input-a`, top: '33%' },
    { type: 'target', position: Position.Left, id: `${id}-input-b`, top: '66%' },
    { type: 'source', position: Position.Right, id: `${id}-output` },
  ];

  return (
    <BaseNode label="Merger" icon="🔗" accentColor="#ec4899" handles={handles}>
      <div style={{ position: 'relative' }}>
        <div className="handle-label handle-label-left" style={{ top: '-6px' }}>input A</div>
        <div className="handle-label handle-label-left" style={{ top: '18px' }}>input B</div>
      </div>
      <div className="node-field">
        <label className="node-field-label">Strategy</label>
        <select
          className="node-field-select"
          value={data?.strategy || 'concatenate'}
          onChange={(e) => updateNodeField(id, 'strategy', e.target.value)}
        >
          <option value="concatenate">Concatenate</option>
          <option value="interleave">Interleave</option>
          <option value="json_merge">JSON Merge</option>
          <option value="array_combine">Array Combine</option>
        </select>
      </div>
    </BaseNode>
  );
};
