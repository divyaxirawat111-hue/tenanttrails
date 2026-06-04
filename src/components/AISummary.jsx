export default function AISummary({ summary, issues }) {
  return (
    <div className="ai-summary">
      <div className="ai-summary-header">
        <span className="ai-badge">✦ AI-GENERATED SUMMARY</span>
      </div>
      <p className="ai-summary-text">{summary}</p>
      {issues && issues.length > 0 && (
        <div className="ai-issues">
          <strong>Key Issues</strong>
          <div className="issue-tags">
            {issues.map((issue, i) => (
              <span key={i} className="issue-tag">
                {issue}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
