import React, { useState } from 'react';

interface Email {
  id: number;
  subject: string;
  from: string;
  to: string;
  preview: string;
  body: string;
  date: Date;
  read: boolean;
  starred: boolean;
  folder: 'inbox' | 'sent' | 'drafts';
}

const MAX_BODY_LENGTH = 250;

export default function App() {
  const [emails, setEmails] = useState<Email[]>([
    {
      id: 1,
      subject: "Welcome to Your New Email Client",
      from: "system@email.com",
      preview: "Get started with your new email experience. We're excited to have you here!",
      date: new Date(),
      read: false,
      starred: false
    },
    {
      id: 2,
      subject: "Your Daily Newsletter",
      from: "news@daily.com",
      preview: "Top stories of the day: Tech updates, world news, and more...",
      date: new Date(Date.now() - 3600000),
      read: true,
      starred: true
    },
    {
      id: 3,
      subject: "Meeting Tomorrow",
      from: "team@company.com",
      preview: "Let's discuss the upcoming project milestones and deadlines...",
      date: new Date(Date.now() - 7200000),
      read: false,
      starred: false
    }
  ]);
  
  const [selectedView, setSelectedView] = useState<'inbox' | 'starred' | 'sent' | 'drafts'>('inbox');
  const [composeOpen, setComposeOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const toggleStar = (emailId: number) => {
    setEmails(emails.map(email =>
      email.id === emailId ? { ...email, starred: !email.starred } : email
    ));
  };

  const markAsRead = (emailId: number) => {
    setEmails(emails.map(email =>
      email.id === emailId ? { ...email, read: true } : email
    ));
  };

  const filteredEmails = emails.filter(email => {
    // First apply folder/view filter
    if (selectedView === 'starred') return email.starred;
    if (selectedView === 'sent') return email.folder === 'sent';
    if (selectedView === 'drafts') return email.folder === 'drafts';
    if (selectedView === 'inbox') return email.folder === 'inbox';
    
    // Then apply search filter if there's a search query
    if (searchQuery) {
      return (email.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
              email.from.toLowerCase().includes(searchQuery.toLowerCase()) ||
              email.to.toLowerCase().includes(searchQuery.toLowerCase()) ||
              email.body.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    
    return true;
  });

  const [newEmail, setNewEmail] = useState({
    to: '',
    subject: '',
    body: ''
  });
  
  const [draftSaved, setDraftSaved] = useState(false);
  const [draftTimer, setDraftTimer] = useState<NodeJS.Timeout | null>(null);

  const saveDraft = () => {
    if (newEmail.to || newEmail.subject || newEmail.body) {
      const draft: Email = {
        id: Date.now(),
        subject: newEmail.subject || '(No Subject)',
        from: 'me@example.com',
        to: newEmail.to,
        preview: newEmail.body.substring(0, 100),
        body: newEmail.body,
        date: new Date(),
        read: true,
        starred: false,
        folder: 'drafts'
      };
      setEmails(prev => [...prev, draft]);
      setDraftSaved(true);
      setTimeout(() => setDraftSaved(false), 2000);
    }
  };

  const sendEmail = () => {
    if (!newEmail.to) {
      alert('Please specify a recipient');
      return;
    }

    const sentEmail: Email = {
      id: Date.now(),
      subject: newEmail.subject || '(No Subject)',
      from: 'me@example.com',
      to: newEmail.to,
      preview: newEmail.body.substring(0, 100),
      body: newEmail.body,
      date: new Date(),
      read: true,
      starred: false,
      folder: 'sent'
    };

    setEmails(prev => [...prev, sentEmail]);
    setNewEmail({ to: '', subject: '', body: '' });
    setComposeOpen(false);
  };

  const ComposeModal = () => (
    <div className="compose-modal" style={{
      position: 'fixed',
      bottom: 0,
      right: '20px',
      width: '500px',
      backgroundColor: 'white',
      boxShadow: '0 -2px 10px rgba(0,0,0,0.1)',
      borderRadius: '8px 8px 0 0',
      zIndex: 1000,
      transformOrigin: 'bottom'
    }}>
      <style>
        {`
          @keyframes slideUp {
            from { transform: translateY(100%); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          .compose-modal {
            animation: slideUp 0.3s ease-out;
          }
          .input-field {
            width: 100%;
            padding: 10px 12px;
            margin-bottom: 12px;
            border: 2px solid #e1e1e1;
            border-radius: 6px;
            font-size: 14px;
            outline: none;
            /* Remove transition from input fields */
          }
          .input-field:focus {
            border-color: #007bff;
            box-shadow: 0 0 0 3px rgba(0,123,255,0.1);
          }
          .button {
            padding: 10px 20px;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            font-weight: 500;
            display: flex;
            align-items: center;
            gap: 8px;
          }
          .button:hover {
            background-color: var(--hover-color, #0056b3);
          }
          .draft-saved {
            animation: fadeIn 0.3s ease-out;
          }
          /* Add styles for file attachment preview */
          .attachment-preview {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 8px;
            background: #f8f9fa;
            border-radius: 4px;
            margin-bottom: 8px;
          }
        `}
      </style>
      <div style={{
        padding: '15px 20px',
        borderBottom: '1px solid #e1e1e1',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: '#f8f9fa',
        borderRadius: '8px 8px 0 0'
      }}>
        <h3 style={{ margin: 0, color: '#2c3e50', fontSize: '1.1rem' }}>✉️ New Message</h3>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          {draftSaved && (
            <span className="draft-saved" style={{ 
              fontSize: '0.85rem', 
              color: '#28a745',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}>
              <span style={{ fontSize: '1.2em' }}>✓</span> Saved
            </span>
          )}
          <button
            onClick={() => {
              saveDraft();
              setComposeOpen(false);
            }}
            className="button"
            style={{
              backgroundColor: 'transparent',
              color: '#666',
              padding: '4px 8px',
              fontSize: '0.9rem'
            }}
          >
            _
          </button>
          <button
            onClick={() => {
              if (newEmail.to || newEmail.subject || newEmail.body) {
                if (window.confirm('Save as draft?')) {
                  saveDraft();
                }
              }
              setComposeOpen(false);
            }}
            className="button"
            style={{
              backgroundColor: 'transparent',
              color: '#666',
              padding: '4px 8px',
              fontSize: '1.2rem'
            }}
          >
            ×
          </button>
        </div>
      </div>
      <div style={{ padding: '20px' }}>
        <input
          type="email"
          placeholder="To"
          value={newEmail.to}
          onChange={e => setNewEmail(prev => ({ ...prev, to: e.target.value }))}
          onBlur={() => {
            if (draftTimer) clearTimeout(draftTimer);
            setDraftTimer(setTimeout(saveDraft, 1000));
          }}
          className="input-field"
          autoComplete="email"
        />
        <input
          type="text"
          placeholder="Subject"
          value={newEmail.subject}
          onChange={e => setNewEmail(prev => ({ ...prev, subject: e.target.value }))}
          onBlur={() => {
            if (draftTimer) clearTimeout(draftTimer);
            setDraftTimer(setTimeout(saveDraft, 1000));
          }}
          className="input-field"
        />
        <div style={{ position: 'relative' }}>
          <textarea
            placeholder="Write your message here... (250 words max)"
            value={newEmail.body}
            onChange={e => {
              const value = e.target.value;
              const wordCount = value.trim() ? value.trim().split(/\s+/).length : 0;
              if (wordCount <= MAX_BODY_LENGTH) {
                setNewEmail(prev => ({ ...prev, body: value }));
              }
            }}
            onBlur={() => {
              if (draftTimer) clearTimeout(draftTimer);
              setDraftTimer(setTimeout(saveDraft, 1000));
            }}
            className="input-field"
            style={{
              height: '200px',
              resize: 'none',
              lineHeight: '1.5',
              overflowY: 'auto',
              display: 'block', // Prevents layout shift
              willChange: 'contents' // Optimizes performance for content changes
            }}
          />
          <div style={{
            position: 'absolute',
            bottom: '10px',
            right: '10px',
            fontSize: '0.8rem',
            color: newEmail.body.split(/\s+/).filter(Boolean).length >= MAX_BODY_LENGTH ? '#dc3545' : '#6c757d',
            padding: '2px 6px',
            borderRadius: '4px',
            backgroundColor: 'rgba(255,255,255,0.9)'
          }}>
            {newEmail.body.split(/\s+/).filter(Boolean).length}/{MAX_BODY_LENGTH} words
          </div>
        </div>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '20px' }}>
          <button
            onClick={saveDraft}
            className="button"
            style={{
              backgroundColor: '#f8f9fa',
              color: '#495057',
              border: '1px solid #ced4da'
            }}
          >
            <span>💾</span> Save Draft
          </button>
          <button
            onClick={sendEmail}
            className="button"
            style={{
              backgroundColor: '#007bff',
              color: 'white'
            }}
          >
            <span>📤</span> Send
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{
      display: 'flex',
      height: '600px',
      maxWidth: '1200px',
      margin: '20px auto',
      border: '1px solid #e1e1e1',
      borderRadius: '8px',
      overflow: 'hidden',
      backgroundColor: '#fff',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      {/* Sidebar */}
      <div style={{
        width: '200px',
        borderRight: '1px solid #e1e1e1',
        backgroundColor: '#f8f9fa',
        padding: '20px'
      }}>
        <button
          onClick={() => setComposeOpen(true)}
          style={{
            width: '100%',
            padding: '10px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '20px',
            marginBottom: '20px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px'
          }}
        >
          <span>✏️</span> Compose
        </button>

        {['inbox', 'starred', 'sent', 'drafts'].map(view => (
          <div
            key={view}
            onClick={() => setSelectedView(view as any)}
            style={{
              padding: '10px',
              marginBottom: '5px',
              cursor: 'pointer',
              borderRadius: '4px',
              backgroundColor: selectedView === view ? '#e9ecef' : 'transparent',
              color: selectedView === view ? '#007bff' : '#212529'
            }}
          >
            {view.charAt(0).toUpperCase() + view.slice(1)}
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Search Bar */}
        <div style={{
          padding: '15px',
          borderBottom: '1px solid #e1e1e1',
          display: 'flex',
          gap: '10px'
        }}>
          <input
            type="text"
            placeholder="Search emails..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              flex: 1,
              padding: '8px 12px',
              border: '1px solid #ced4da',
              borderRadius: '4px',
              fontSize: '0.9rem'
            }}
          />
        </div>

        {/* Email List */}
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {filteredEmails.map(email => (
            <div
              key={email.id}
              onClick={() => markAsRead(email.id)}
              style={{
                padding: '15px',
                borderBottom: '1px solid #e1e1e1',
                cursor: 'pointer',
                backgroundColor: email.read ? '#fff' : '#f8f9fa',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleStar(email.id);
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: email.starred ? '#ffc107' : '#adb5bd',
                  fontSize: '1.2rem'
                }}
              >
                ★
              </button>
              <div style={{ flex: 1 }}>
                <div style={{
                  fontWeight: email.read ? 'normal' : 'bold',
                  marginBottom: '4px'
                }}>
                  {email.subject}
                </div>
                <div style={{
                  fontSize: '0.9rem',
                  color: '#6c757d',
                  display: 'flex',
                  justifyContent: 'space-between'
                }}>
                  <span>{email.from}</span>
                  <span>{email.date.toLocaleTimeString()}</span>
                </div>
                <div style={{
                  fontSize: '0.9rem',
                  color: '#6c757d',
                  marginTop: '4px'
                }}>
                  {email.preview}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {composeOpen && <ComposeModal />}
    </div>
  );
}
