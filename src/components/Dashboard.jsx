import { useState } from 'react';
import ChatPane from './ChatPane';
import DocumentPane from './DocumentPane';
import { ArrowLeft, User, LayoutDashboard, Settings } from 'lucide-react';
import './Dashboard.css';

export default function Dashboard({ onBack }) {
  const [activeDocument, setActiveDocument] = useState('resume'); // resume, linkedin, coverLetter
  const [documentContent, setDocumentContent] = useState('');

  // Function to simulate AI generating document content based on chat
  const handleContentUpdate = (content) => {
    setDocumentContent(content);
  };

  return (
    <div className="dashboard main-content">
      <div className="sidebar glass-panel">
        <div className="sidebar-top">
          <button className="icon-btn" onClick={onBack} title="Back to Home">
            <ArrowLeft size={24} />
          </button>
          <div className="sidebar-divider"></div>
          <button className="icon-btn active" title="Dashboard">
            <LayoutDashboard size={24} />
          </button>
          <button className="icon-btn" title="Profile">
            <User size={24} />
          </button>
        </div>
        <div className="sidebar-bottom">
          <button className="icon-btn" title="Settings">
            <Settings size={24} />
          </button>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="pane chat-pane">
          <ChatPane onContentUpdate={handleContentUpdate} />
        </div>
        <div className="pane-divider"></div>
        <div className="pane document-pane">
          <DocumentPane 
            activeDocument={activeDocument} 
            setActiveDocument={setActiveDocument}
            content={documentContent}
          />
        </div>
      </div>
    </div>
  );
}
