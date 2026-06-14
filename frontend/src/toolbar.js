import DraggableNode from './draggableNode';

const nodeCategories = [
  {
    title: 'Input / Output',
    nodes: [
      { type: 'customInput', label: 'Input', icon: '\u2B95', color: '#6366f1' },
      { type: 'customOutput', label: 'Output', icon: '\uD83D\uDCE4', color: '#8b5cf6' },
    ],
  },
  {
    title: 'AI & Processing',
    nodes: [
      { type: 'llm', label: 'LLM', icon: '\uD83E\uDDE0', color: '#f59e0b' },
      { type: 'text', label: 'Text', icon: '\uD83D\uDCDD', color: '#10b981' },
      { type: 'transformer', label: 'Transform', icon: '\u2699\uFE0F', color: '#3b82f6' },
      { type: 'api', label: 'API Call', icon: '\uD83C\uDF10', color: '#14b8a6' },
    ],
  },
  {
    title: 'Logic & Flow',
    nodes: [
      { type: 'filter', label: 'Filter', icon: '\uD83D\uDD0D', color: '#ef4444' },
      { type: 'conditional', label: 'Condition', icon: '\uD83D\uDD00', color: '#f97316' },
      { type: 'merger', label: 'Merger', icon: '\uD83D\uDD17', color: '#ec4899' },
    ],
  },
];

const Toolbar = () => {
  return (
    <aside className="toolbar">
      <div className="toolbar-header">
        <h2 className="toolbar-title">{'\u26A1'} Pipeline Nodes</h2>
        <p className="toolbar-subtitle">Drag nodes to the canvas</p>
      </div>
      <div className="toolbar-categories">
        {nodeCategories.map((category) => (
          <div key={category.title} className="toolbar-category">
            <h3 className="category-title">{category.title}</h3>
            <div className="category-nodes">
              {category.nodes.map((node) => (
                <DraggableNode
                  key={node.type}
                  type={node.type}
                  label={node.label}
                  icon={node.icon}
                  color={node.color}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default Toolbar;
