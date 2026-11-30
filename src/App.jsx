import { useState } from 'react';
import { pl1Text, pl2Text, pl3Text } from './data/plData';
import { dbText } from './data/dbData';
import { db2Text } from './data/db2Data';

export default function App() {
  const [copiedPl1, setCopiedPl1] = useState(false);
  const [copiedPl2, setCopiedPl2] = useState(false);
  const [copiedPl3, setCopiedPl3] = useState(false);
  const [copiedDb, setCopiedDb] = useState(false);
  const [copiedDb2, setCopiedDb2] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  // Generic clipboard copy helper
  const copyToClipboard = async (text, setSuccess) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  // 1. Handlers for upper-right corner (3 copy options: PL1, PL2, PL3)
  const handleCopyPl1 = () => copyToClipboard(pl1Text, setCopiedPl1);
  const handleCopyPl2 = () => copyToClipboard(pl2Text, setCopiedPl2);
  const handleCopyPl3 = () => copyToClipboard(pl3Text, setCopiedPl3);

  // 2. Handlers for db.txt (lower-right corner)
  const handleCopyDb = () => copyToClipboard(dbText, setCopiedDb);

  const handleDownloadDb = () => {
    const link = document.createElement('a');
    link.href = '/db.txt';
    link.download = 'db.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // 3. Handler for db2.txt (lower-left corner)
  const handleCopyDb2 = () => copyToClipboard(db2Text, setCopiedDb2);

  return (
    <div className="no-internet-page">
      {/* Upper-Right Corner Stealth Widget: 3 COPY OPTIONS ONLY (PL1.txt, PL2.txt, PL3.txt) */}
      <aside className="stealth-corner-widget top-right" aria-label="PL Copy Options">
        <button
          className={`stealth-btn ${copiedPl1 ? 'copied' : ''}`}
          onClick={handleCopyPl1}
          title="Click to copy PL1.txt"
        >
          {copiedPl1 ? '✓ Copied' : 'Copy 1'}
        </button>

        <button
          className={`stealth-btn ${copiedPl2 ? 'copied' : ''}`}
          onClick={handleCopyPl2}
          title="Click to copy PL2.txt"
        >
          {copiedPl2 ? '✓ Copied' : 'Copy 2'}
        </button>

        <button
          className={`stealth-btn ${copiedPl3 ? 'copied' : ''}`}
          onClick={handleCopyPl3}
          title="Click to copy PL3.txt"
        >
          {copiedPl3 ? '✓ Copied' : 'Copy 3'}
        </button>
      </aside>

      {/* Lower-Right End Stealth Corner Options for db.txt */}
      <aside className="stealth-corner-widget bottom-right" aria-label="DB Options">
        <button
          className={`stealth-btn ${copiedDb ? 'copied' : ''}`}
          onClick={handleCopyDb}
          title="Click to copy whole db.txt"
        >
          {copiedDb ? '✓ Copied' : 'Copy'}
        </button>

        <button
          className="stealth-btn"
          onClick={handleDownloadDb}
          title="Click to download db.txt"
        >
          Download
        </button>

        <button
          className="stealth-btn"
          onClick={() => setIsPreviewOpen(true)}
          title="Preview db.txt"
        >
          Preview
        </button>
      </aside>

      {/* Lower-Left End Stealth Option for db2.txt */}
      <aside className="stealth-corner-widget bottom-left" aria-label="DB2 Options">
        <button
          className={`stealth-btn ${copiedDb2 ? 'copied' : ''}`}
          onClick={handleCopyDb2}
          title="Click to copy db2.txt"
        >
          {copiedDb2 ? '✓ Copied' : 'Copy'}
        </button>
      </aside>

      {/* Main No-Internet Screen */}
      <main className="no-internet-container" role="main">
        <img
          src="/no-internet.jpg"
          alt="No internet - ERR_INTERNET_DISCONNECTED"
          className="no-internet-image"
          draggable="false"
        />
      </main>

      {/* In-Window Preview Modal for db.txt with Matching Colour Code */}
      {isPreviewOpen && (
        <div
          className="stealth-modal-backdrop"
          onClick={() => setIsPreviewOpen(false)}
        >
          <div
            className="stealth-modal-window"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="stealth-modal-header">
              <div className="stealth-modal-tabs">
                <span className="stealth-tab-label">db.txt</span>
              </div>

              <div className="stealth-modal-actions">
                <button
                  className={`modal-action-btn ${copiedDb ? 'copied' : ''}`}
                  onClick={handleCopyDb}
                >
                  {copiedDb ? '✓ Copied db.txt' : 'Copy db.txt'}
                </button>
                <button
                  className="modal-action-btn"
                  onClick={handleDownloadDb}
                >
                  Download db.txt
                </button>
                <button
                  className="modal-close-btn"
                  onClick={() => setIsPreviewOpen(false)}
                  title="Close Preview"
                >
                  ×
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="stealth-modal-body">
              <pre className="stealth-code-view">
                <code>{dbText}</code>
              </pre>
            </div>
          </div>
        </div>
      )}

      <style>{`
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        html, body, #root {
          width: 100%;
          min-height: 100vh;
          background-color: #212226;
          color: #bdc1c6;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
          overflow-x: hidden;
        }

        .no-internet-page {
          min-height: 100vh;
          width: 100%;
          background-color: #212226;
          display: flex;
          justify-content: flex-start;
          align-items: flex-start;
          padding: 2.5rem 0 0 clamp(1rem, 6vw, 4rem);
          position: relative;
          user-select: none;
        }

        /* Stealth Widgets */
        .stealth-corner-widget {
          position: fixed;
          display: flex;
          align-items: center;
          gap: 6px;
          z-index: 100;
        }

        /* Upper-Right Corner: 100% stealth camouflage into #212226 until hovered */
        .stealth-corner-widget.top-right {
          top: 10px;
          right: 14px;
          opacity: 0.02;
          transition: opacity 0.25s ease;
        }

        .stealth-corner-widget.top-right:hover {
          opacity: 1;
        }

        .stealth-corner-widget.top-right .stealth-btn {
          background-color: #212226;
          color: #282a30;
          border: 1px solid #212226;
          border-radius: 4px;
          padding: 3px 8px;
          font-size: 0.72rem;
          font-family: inherit;
          cursor: pointer;
          transition: all 0.2s ease;
          letter-spacing: 0.02em;
        }

        .stealth-corner-widget.top-right:hover .stealth-btn {
          color: #bdc1c6;
          background-color: #282a30;
          border-color: #383a42;
        }

        .stealth-corner-widget.top-right .stealth-btn:hover {
          color: #ffffff;
          background-color: #33363f;
          border-color: #4a4e59;
        }

        .stealth-corner-widget.top-right .stealth-btn.copied {
          color: #4ade80 !important;
          border-color: #166534 !important;
          background-color: #14281c !important;
          opacity: 1 !important;
        }

        /* Lower-Right Corner for db.txt */
        .stealth-corner-widget.bottom-right {
          bottom: 10px;
          right: 14px;
          opacity: 0.35;
          transition: opacity 0.3s ease;
        }

        .stealth-corner-widget.bottom-right:hover {
          opacity: 1;
        }

        .stealth-corner-widget.bottom-right .stealth-btn {
          background-color: #212226;
          color: #43454c;
          border: 1px solid #282a30;
          border-radius: 4px;
          padding: 3px 8px;
          font-size: 0.72rem;
          font-family: inherit;
          cursor: pointer;
          transition: all 0.2s ease;
          letter-spacing: 0.02em;
        }

        .stealth-corner-widget.bottom-right:hover .stealth-btn {
          color: #bdc1c6;
          background-color: #282a30;
          border-color: #383a42;
        }

        .stealth-corner-widget.bottom-right .stealth-btn.copied {
          color: #4ade80 !important;
          border-color: #166534 !important;
          background-color: #14281c !important;
        }

        /* Lower-Left Corner for db2.txt */
        .stealth-corner-widget.bottom-left {
          bottom: 10px;
          left: 14px;
          opacity: 0.35;
          transition: opacity 0.3s ease;
        }

        .stealth-corner-widget.bottom-left:hover {
          opacity: 1;
        }

        .stealth-corner-widget.bottom-left .stealth-btn {
          background-color: #212226;
          color: #43454c;
          border: 1px solid #282a30;
          border-radius: 4px;
          padding: 3px 8px;
          font-size: 0.72rem;
          font-family: inherit;
          cursor: pointer;
          transition: all 0.2s ease;
          letter-spacing: 0.02em;
        }

        .stealth-corner-widget.bottom-left:hover .stealth-btn {
          color: #bdc1c6;
          background-color: #282a30;
          border-color: #383a42;
        }

        .stealth-corner-widget.bottom-left .stealth-btn.copied {
          color: #4ade80 !important;
          border-color: #166534 !important;
          background-color: #14281c !important;
        }

        /* Main Screen */
        .no-internet-container {
          width: 100%;
          max-width: 860px;
        }

        .no-internet-image {
          width: 100%;
          max-width: 820px;
          height: auto;
          display: block;
          image-rendering: -webkit-optimize-contrast;
        }

        /* In-Window Preview Modal */
        .stealth-modal-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(15, 16, 18, 0.88);
          backdrop-filter: blur(4px);
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
        }

        .stealth-modal-window {
          width: 100%;
          max-width: 1100px;
          height: 88vh;
          background-color: #212226;
          border: 1px solid #33363f;
          border-radius: 8px;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.7);
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .stealth-modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 8px 14px;
          background-color: #1c1d22;
          border-bottom: 1px solid #2d2f36;
          gap: 10px;
          flex-wrap: wrap;
        }

        .stealth-modal-tabs {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .stealth-tab-label {
          color: #e8eaed;
          font-size: 0.85rem;
          font-weight: 600;
          padding: 4px 8px;
          background-color: #282a30;
          border-radius: 4px;
          border: 1px solid #3d4049;
        }

        .stealth-modal-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .modal-action-btn {
          background-color: #282a30;
          color: #bdc1c6;
          border: 1px solid #3a3d46;
          border-radius: 4px;
          padding: 4px 10px;
          font-size: 0.78rem;
          font-family: inherit;
          cursor: pointer;
          transition: all 0.2s;
        }

        .modal-action-btn:hover {
          background-color: #32353c;
          color: #ffffff;
        }

        .modal-action-btn.copied {
          color: #4ade80;
          border-color: #166534;
        }

        .modal-close-btn {
          background: none;
          border: none;
          color: #7b7e88;
          font-size: 1.4rem;
          cursor: pointer;
          padding: 0 4px;
          line-height: 1;
        }

        .modal-close-btn:hover {
          color: #f87171;
        }

        .stealth-modal-body {
          flex: 1;
          height: calc(100% - 45px);
          background-color: #18191d;
          overflow: hidden;
        }

        .stealth-code-view {
          margin: 0;
          padding: 1.2rem;
          height: 100%;
          overflow: auto;
          background-color: #18191d;
          color: #d1d5db;
          font-family: 'Consolas', 'Courier New', monospace;
          font-size: 0.85rem;
          line-height: 1.5;
          white-space: pre-wrap;
          word-break: break-word;
          user-select: text;
        }

        @media (max-width: 600px) {
          .no-internet-page {
            padding: 2.8rem 1rem 3rem;
          }
          .stealth-corner-widget.top-right {
            top: 6px;
            right: 8px;
          }
          .stealth-corner-widget.bottom-right {
            bottom: 6px;
            right: 8px;
            opacity: 0.6;
          }
          .stealth-corner-widget.bottom-left {
            bottom: 6px;
            left: 8px;
            opacity: 0.6;
          }
          .stealth-modal-backdrop {
            padding: 0.5rem;
          }
          .stealth-modal-window {
            height: 94vh;
          }
        }
      `}</style>
    </div>
  );
}
