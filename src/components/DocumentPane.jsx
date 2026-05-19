import { Download, Copy, Maximize2, FileText, Globe, MessageSquare } from 'lucide-react';
import { useRef } from 'react';
import html2pdf from 'html2pdf.js';

export default function DocumentPane({ activeDocument, setActiveDocument, content }) {
  const documentRef = useRef(null);

  const handleDownloadPDF = () => {
    if (!documentRef.current || !content) return;
    
    const element = documentRef.current;
    const opt = {
      margin:       0.5,
      filename:     `ElevateAI_${activeDocument}.pdf`,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2 },
      jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    
    html2pdf().set(opt).from(element).save();
  };

  // Simple markdown-to-html parser
  const renderContent = () => {
    if (!content) {
      return (
        <div className="empty-state">
          <FileText size={48} />
          <p>Your optimized document will appear here</p>
        </div>
      );
    }

    const htmlContent = content
      .split('\n')
      .map(line => {
        if (line.startsWith('# ')) return `<h1>${line.substring(2)}</h1>`;
        if (line.startsWith('## ')) return `<h2>${line.substring(3)}</h2>`;
        if (line.startsWith('* ')) return `<li>${line.substring(2).replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</li>`;
        if (line.trim() === '') return '';
        
        let parsedLine = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        return `<p>${parsedLine}</p>`;
      })
      .join('');

    const formattedHtml = htmlContent.replace(/(<li>.*<\/li>)/g, '<ul>$1</ul>').replace(/<\/ul><ul>/g, '');

    return <div ref={documentRef} dangerouslySetInnerHTML={{ __html: formattedHtml }} />;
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
          <button className="icon-btn" title="Copy to Clipboard" onClick={() => navigator.clipboard.writeText(content)}>
            <Copy size={18} />
          </button>
          <button className="icon-btn" title="Download PDF" onClick={handleDownloadPDF}>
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
