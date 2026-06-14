import { Handle } from 'reactflow';
import './BaseNode.css';

const BaseNode = ({ label, icon, accentColor, handles = [], children, minWidth = 240 }) => {
  return (
    <div className="base-node" style={{ '--accent': accentColor, minWidth: `${minWidth}px` }}>
      <div className="base-node-header">
        <span className="base-node-icon">{icon}</span>
        <span className="base-node-title">{label}</span>
      </div>
      {children && <div className="base-node-body">{children}</div>}
      {handles.map((handle, idx) => (
        <Handle
          key={handle.id || `handle-${idx}`}
          type={handle.type}
          position={handle.position}
          id={handle.id}
          className={`base-handle base-handle-${handle.type}`}
          style={{
            ...handle.style,
            top: handle.top,
            background: accentColor,
          }}
        />
      ))}
    </div>
  );
};

export default BaseNode;
