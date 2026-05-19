import { Download, Copy, Maximize2, FileText, Globe, MessageSquare } from 'lucide-react';

export default function DocumentPane({ activeDocument, setActiveDocument, content }) {
  
  // Simple markdown-to-html parser for our mock content
  const renderContent = () => {
    if (!content) {
      return (
        <div className="empty-state">
          <FileText size={48} />
          <p>Your optimized document will appear here</p>
        </div>
      );
    }

    // Very basic markdown parsing for demo purposes
    const htmlContent = content
      .split('\n')
      .map(line => {
        if (line.startsWith('# ')) return `<h1>${line.substring(2)}</h1>`;
        if (line.startsWith('## ')) return `<h2>${line.substring(3)}</h2>`;
        if (line.startsWith('* ')) return `<li>${line.substring(2).replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</li>`;
        if (line.trim() === '') return '';
        
        // Handle bolding in normal text
        let parsedLine = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        return `<p>${parsedLine}</p>`;
      })
      .join('');

    // Wrap list items in ul
    const formattedHtml = htmlContent.replace(/(<li>.*<\/li>)/g, '<ul>$1</ul>').replace(/<\/ul><ul>/g, '');

    return <div dangerouslySetInnerHTML={{ __html: formattedHtml }} />;
  };

  return (
    <>
      <div className="doc-header">
        <div className="doc-tabs">
          <button 
            className={`doc-tab ${activeDocument === 'resume' ? 'active' : ''}`}
            onClick={() => setActiveDocument('resume')}
          >
            <div className="flex-center" style={{ gap: '6px' }}>
              <FileText size={14} /> Resume (ATS)
            </div>
          </button>
          <button 
            className={`doc-tab ${activeDocument === 'linkedin' ? 'active' : ''}`}
            onClick={() => setActiveDocument('linkedin')}
          >
            <div className="flex-center" style={{ gap: '6px' }}>
              <Globe size={14} /> LinkedIn
            </div>
          </button>
          <button 
            className={`doc-tab ${activeDocument === 'coverLetter' ? 'active' : ''}`}
            onClick={() => setActiveDocument('coverLetter')}
          >
            <div className="flex-center" style={{ gap: '6px' }}>
              <MessageSquare size={14} /> Cover Letter
            </div>
          </button>
        </div>
        <div className="doc-actions">
          <button className="icon-btn" title="Copy to Clipboard">
            <Copy size={18} />
          </button>
          <button className="icon-btn" title="Download PDF">
            <Download size={18} />
          </button>
          <button className="icon-btn" title="Fullscreen">
            <Maximize2 size={18} />
          </button>
        </div>
      </div>
      
      <div className="doc-content-area">
        <div className="document-sheet">
          {renderContent()}
        </div>
      </div>
    </>
  );
}
