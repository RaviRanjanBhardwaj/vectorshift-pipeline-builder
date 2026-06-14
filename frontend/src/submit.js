import useStore from './store';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8000';

const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

  const handleSubmit = async () => {
    try {
      const payload = {
        nodes: nodes.map((n) => ({
          id: n.id,
          type: n.type,
          data: n.data,
          position: n.position,
        })),
        edges: edges.map((e) => ({
          id: e.id,
          source: e.source,
          target: e.target,
          sourceHandle: e.sourceHandle,
          targetHandle: e.targetHandle,
        })),
      };

      const response = await fetch(`${BACKEND_URL}/pipelines/parse`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const result = await response.json();

      alert(
        `Pipeline Analysis Results:\n\n` +
        `\u2022 Number of Nodes: ${result.num_nodes}\n` +
        `\u2022 Number of Edges: ${result.num_edges}\n` +
        `\u2022 Is Valid DAG: ${result.is_dag ? '\u2705 Yes' : '\u274C No'}\n\n` +
        `${result.is_dag ? 'The pipeline is a valid Directed Acyclic Graph!' : 'Warning: The pipeline contains cycles and is NOT a valid DAG.'}`
      );
    } catch (error) {
      alert(`Error submitting pipeline: ${error.message}`);
    }
  };

  return (
    <div className="submit-container">
      <button className="submit-button" onClick={handleSubmit} type="button">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        Submit Pipeline
      </button>
    </div>
  );
};

export default SubmitButton;
