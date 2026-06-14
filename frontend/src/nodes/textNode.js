import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Position, Handle } from 'reactflow';
import BaseNode from './BaseNode';
import useStore from '../store';

const VARIABLE_REGEX = /\{\{\s*(\w+)\s*\}\}/g;

export const TextNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [text, setText] = useState(data?.text || '{{input}}');
  const textareaRef = useRef(null);

  const variables = useMemo(() => {
    const matches = [...text.matchAll(VARIABLE_REGEX)];
    return [...new Set(matches.map((m) => m[1]))];
  }, [text]);

  const resizeTextarea = useCallback(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.max(60, textarea.scrollHeight)}px`;
    }
  }, []);

  useEffect(() => {
    resizeTextarea();
  }, [text, resizeTextarea]);

  const handleTextChange = (e) => {
    const newText = e.target.value;
    setText(newText);
    updateNodeField(id, 'text', newText);
  };

  const staticHandles = [
    { type: 'source', position: Position.Right, id: `${id}-output` },
  ];

  const handleSpacing = 28;
  const headerHeight = 40;
  const bodyPadding = 12;
  const textareaMinHeight = 60;

  return (
    <BaseNode label="Text" icon="📝" accentColor="#10b981" handles={staticHandles} minWidth={280}>
      <div className="node-field">
        <label className="node-field-label">Text Content</label>
        <textarea
          ref={textareaRef}
          className="node-field-textarea"
          value={text}
          onChange={handleTextChange}
          placeholder="Type text here... Use {{variable}} for dynamic inputs"
          style={{ minHeight: `${textareaMinHeight}px` }}
        />
      </div>

      {variables.length > 0 && (
        <div className="node-field">
          <label className="node-field-label">Variables ({variables.length})</label>
          <div className="dynamic-handles-section">
            {variables.map((variable, index) => (
              <div key={variable} className="dynamic-handle-row">
                <Handle
                  type="target"
                  position={Position.Left}
                  id={`${id}-var-${variable}`}
                  className="base-handle base-handle-target"
                  style={{
                    background: '#10b981',
                    top: `${headerHeight + bodyPadding + textareaMinHeight + 52 + (index * handleSpacing)}px`,
                  }}
                />
                <span className="dynamic-handle-label">{`{{ ${variable} }}`}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </BaseNode>
  );
};
