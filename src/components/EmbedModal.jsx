import { useState, useEffect } from 'react';

// Builds the iframe snippet using the current page origin (works on localhost
// and on any deployed URL automatically).
function buildSnippet() {
  const url = window.location.origin;
  return `<iframe\n  src="${url}"\n  width="100%"\n  height="700"\n  style="border:none;border-radius:12px;"\n  title="ROI Calculator"\n  loading="lazy"\n></iframe>`;
}

function EmbedModal({ onClose }) {
  const snippet = buildSnippet();
  const [copied, setCopied] = useState(false);

  // Close on Escape key
  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback for browsers that block clipboard without interaction
      const ta = document.createElement('textarea');
      ta.value = snippet;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  }

  return (
    /* Clicking the backdrop closes the modal */
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        onClick={e => e.stopPropagation()} /* clicks inside don't bubble to backdrop */
        role="dialog"
        aria-modal="true"
        aria-labelledby="embed-modal-title"
      >
        <div className="modal-header">
          <h2 className="modal-title" id="embed-modal-title">Embed this Calculator</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">&#x2715;</button>
        </div>

        <p className="modal-description">
          Copy the code below and paste it into any webpage to embed the ROI Calculator.
        </p>

        <div className="embed-snippet-wrapper">
          <pre className="embed-snippet">{snippet}</pre>
        </div>

        <div className="modal-footer">
          <button
            className={`btn-copy${copied ? ' btn-copy--success' : ''}`}
            onClick={handleCopy}
          >
            {copied ? 'Copied!' : 'Copy Code'}
          </button>
          <button className="btn-secondary" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}

export default EmbedModal;
