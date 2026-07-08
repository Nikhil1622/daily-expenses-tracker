import React, { useState } from 'react';
import { 
  Folder, 
  FileCode, 
  Copy, 
  Check, 
  Download, 
  Terminal, 
  Search, 
  Database, 
  BookOpen, 
  Settings, 
  HelpCircle,
  FileText
} from 'lucide-react';
import { flutterFiles, FlutterFile } from '../flutterCode';

// A lightweight, highly performant syntax highlighting function for Dart, YAML, and JSON.
function highlightCode(code: string, language: string): React.ReactNode {
  if (language === 'yaml') {
    return code.split('\n').map((line, i) => {
      // Highlight comments
      if (line.trim().startsWith('#')) {
        return <div key={i} className="text-emerald-500 font-mono text-sm">{line}</div>;
      }
      // Highlight keys
      const match = line.match(/^(\s*)([\w-]+:)(.*)$/);
      if (match) {
        return (
          <div key={i} className="font-mono text-sm">
            <span>{match[1]}</span>
            <span className="text-violet-400 font-medium">{match[2]}</span>
            <span className="text-amber-300">{match[3]}</span>
          </div>
        );
      }
      return <div key={i} className="text-gray-300 font-mono text-sm">{line}</div>;
    });
  }

  if (language === 'json') {
    return code.split('\n').map((line, i) => {
      // Highlight keys vs values
      const match = line.match(/^(\s*)("[^"]+")(\s*:\s*)(.*)$/);
      if (match) {
        const isStringVal = match[4].includes('"');
        return (
          <div key={i} className="font-mono text-sm">
            <span>{match[1]}</span>
            <span className="text-indigo-300">{match[2]}</span>
            <span className="text-gray-400">{match[3]}</span>
            <span className={isStringVal ? "text-amber-200" : "text-sky-300"}>{match[4]}</span>
          </div>
        );
      }
      return <div key={i} className="text-gray-300 font-mono text-sm">{line}</div>;
    });
  }

  // Dart high-fidelity highlighting
  const keywords = /\b(import|class|extends|implements|with|factory|const|final|var|required|this|super|return|get|set|await|async|Future|Stream|double|int|String|bool|DateTime|List|Map|void|dynamic|@freezed|@Default|part|part of|part|override|const|final|final|if|else|switch|case|break|default)\b/g;

  return code.split('\n').map((line, i) => {
    // Comments
    if (line.trim().startsWith('//')) {
      return <div key={i} className="text-emerald-500 font-mono text-sm select-text">{line}</div>;
    }
    
    // Highlight annotations
    let lineContent = line;
    const parts: React.ReactNode[] = [];
    
    // Simple split for coloring basic keywords and types
    const tokens = line.split(/(\s+|,|\(|\)|\{|\}|\[|\]|;|\.|=|\+|-|<|>|:|\?)/);
    
    const renderedLine = tokens.map((token, tIdx) => {
      if (keywords.test(token)) {
        return <span key={tIdx} className="text-violet-400 font-medium">{token}</span>;
      }
      if (token.startsWith('@')) {
        return <span key={tIdx} className="text-pink-400 font-semibold">{token}</span>;
      }
      if (/^[A-Z]\w+/.test(token) && token !== 'DateTime' && token !== 'String' && token !== 'List' && token !== 'Map' && token !== 'Future' && token !== 'Stream') {
        return <span key={tIdx} className="text-sky-300 font-medium">{token}</span>; // Widgets, Classes
      }
      if (/^'[^']*'|^"[^"]*"/.test(token)) {
        return <span key={tIdx} className="text-amber-200">{token}</span>; // Strings
      }
      if (/^\d+(\.\d+)?$/.test(token)) {
        return <span key={tIdx} className="text-amber-400">{token}</span>; // Numbers
      }
      return <span key={tIdx} className="text-gray-100">{token}</span>;
    });

    return (
      <div key={i} className="font-mono text-sm flex hover:bg-slate-800/40 px-2 rounded select-text">
        <span className="w-8 text-right pr-4 text-slate-600 select-none border-r border-slate-800 mr-4">{i + 1}</span>
        <span className="flex-1 whitespace-pre">{renderedLine}</span>
      </div>
    );
  });
}

export default function DeveloperHub() {
  const [activeFile, setActiveFile] = useState<FlutterFile>(flutterFiles[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'code' | 'security' | 'setup'>('code');

  const handleCopy = () => {
    navigator.clipboard.writeText(activeFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    // Generate individual file download
    const blob = new Blob([activeFile.content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = activeFile.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownloadAll = () => {
    // Simulates generating an archive by downloading individual deliverables or offering detailed structures
    flutterFiles.forEach((file) => {
      const blob = new Blob([file.content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = file.name.replace(/\//g, '_');
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  };

  const filteredFiles = flutterFiles.filter(file => 
    file.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    file.path.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div id="dev-hub-root" className="flex flex-col h-full bg-slate-950 text-slate-100 border-l border-slate-800">
      {/* Dev Hub Header */}
      <div className="p-4 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/60 backdrop-blur">
        <div>
          <h2 className="text-xl font-display font-semibold tracking-tight text-white flex items-center gap-2">
            <Terminal className="text-indigo-400 h-5 w-5" />
            Flutter Clean Architecture Codebase
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Production-ready code conforming to Riverpod, Firebase Offline Sync, and Material 3 guidelines.
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            id="btn-dl-all"
            onClick={handleDownloadAll}
            className="flex items-center gap-1 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white text-xs font-semibold rounded-lg transition-all shadow-md cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            Export Bundle
          </button>
        </div>
      </div>

      {/* Tab Selectors */}
      <div className="flex border-b border-slate-800 bg-slate-950 px-2">
        <button
          id="tab-code-btn"
          onClick={() => setActiveTab('code')}
          className={`flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold border-b-2 transition-all cursor-pointer ${
            activeTab === 'code' 
              ? 'border-indigo-500 text-indigo-400' 
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <FileCode className="h-3.5 w-3.5" />
          Code Explorer
        </button>
        <button
          id="tab-sec-btn"
          onClick={() => setActiveTab('security')}
          className={`flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold border-b-2 transition-all cursor-pointer ${
            activeTab === 'security' 
              ? 'border-indigo-500 text-indigo-400' 
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Database className="h-3.5 w-3.5" />
          Security Rules
        </button>
        <button
          id="tab-setup-btn"
          onClick={() => setActiveTab('setup')}
          className={`flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold border-b-2 transition-all cursor-pointer ${
            activeTab === 'setup' 
              ? 'border-indigo-500 text-indigo-400' 
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <BookOpen className="h-3.5 w-3.5" />
          Setup Guide
        </button>
      </div>

      {/* Dynamic Content Viewport */}
      <div className="flex-1 overflow-hidden flex flex-col md:flex-row">
        {activeTab === 'code' && (
          <>
            {/* File Explorer Sidebar */}
            <div className="w-full md:w-64 border-r border-slate-800 bg-slate-900/40 flex flex-col h-48 md:h-full">
              <div className="p-3 border-b border-slate-800/80">
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-500" />
                  <input
                    id="search-file-input"
                    type="text"
                    placeholder="Search file path..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-slate-950 text-slate-200 placeholder-slate-500 text-xs rounded-md pl-8 pr-3 py-1.5 border border-slate-800 outline-none focus:border-indigo-500 transition-all"
                  />
                </div>
              </div>

              {/* Directory Listing */}
              <div className="flex-1 overflow-y-auto p-2 space-y-1 select-none">
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider px-2 mb-2">
                  Project Workspace
                </div>
                
                {filteredFiles.map((file) => {
                  const isSelected = activeFile.path === file.path;
                  return (
                    <button
                      key={file.path}
                      id={`file-${file.name.replace('.', '-')}`}
                      onClick={() => setActiveFile(file)}
                      className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-xs text-left transition-all group cursor-pointer ${
                        isSelected 
                          ? 'bg-indigo-600/20 text-indigo-300 border-l-2 border-indigo-500' 
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                      }`}
                    >
                      {file.language === 'yaml' ? (
                        <Settings className="h-3.5 w-3.5 text-amber-500" />
                      ) : file.language === 'json' ? (
                        <Database className="h-3.5 w-3.5 text-sky-400" />
                      ) : (
                        <FileCode className="h-3.5 w-3.5 text-indigo-400" />
                      )}
                      <div className="truncate flex-1">
                        <span className="block text-[11px] font-mono leading-tight truncate">{file.name}</span>
                        <span className="block text-[9px] text-slate-500 truncate group-hover:text-slate-400">{file.path}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Code Viewport Panel */}
            <div className="flex-1 flex flex-col bg-slate-950 overflow-hidden h-96 md:h-full">
              {/* Active File Metadata */}
              <div className="p-3 border-b border-slate-800/80 bg-slate-900/10 flex items-center justify-between">
                <div>
                  <span className="text-xs font-mono font-medium text-white block">{activeFile.path}</span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">{activeFile.description}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    id="copy-code-btn"
                    onClick={handleCopy}
                    className="p-1.5 hover:bg-slate-800/80 rounded border border-slate-800/60 text-slate-300 hover:text-white transition-all cursor-pointer relative"
                    title="Copy to Clipboard"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  </button>
                  <button
                    id="download-file-btn"
                    onClick={handleDownload}
                    className="p-1.5 hover:bg-slate-800/80 rounded border border-slate-800/60 text-slate-300 hover:text-white transition-all cursor-pointer"
                    title="Download Source File"
                  >
                    <Download className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Colored Pre Block */}
              <div className="flex-1 overflow-auto p-4 bg-slate-900/10 hover:bg-slate-900/20 transition-all select-text selection:bg-indigo-500/30">
                <pre className="font-mono text-xs leading-normal select-text">
                  <code>{highlightCode(activeFile.content, activeFile.language)}</code>
                </pre>
              </div>
            </div>
          </>
        )}

        {activeTab === 'security' && (
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-900/10">
            <div>
              <h3 className="text-lg font-display font-medium text-white mb-2">Firestore Security Safeguards</h3>
              <p className="text-xs text-slate-300 leading-relaxed max-w-3xl">
                The Firestore Security Rules have been hardened following Zero-Trust best-practices. They mandate strict schema sizes, type-safety checks, immutable dates/identities, and verify ownership at every relational gate.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-900/80 p-4 rounded-lg border border-slate-800/80 shadow-md">
                <h4 className="text-sm font-semibold text-indigo-300 mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                  Identity Guarding
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Users can only perform read/write actions on documents nested under their unique identifier matches: 
                  <code className="bg-slate-950 px-1 py-0.5 rounded text-indigo-400 mx-1">/users/{"{userId}"}</code>. Self-assigning roles or spoofing owner ids is physically locked.
                </p>
              </div>

              <div className="bg-slate-900/80 p-4 rounded-lg border border-slate-800/80 shadow-md">
                <h4 className="text-sm font-semibold text-amber-300 mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                  Anti-Update Gaps
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  The <code className="bg-slate-950 px-1 py-0.5 rounded text-amber-400">isValid[Entity]</code> validators enforce exact map keys, restrict string lengths to prevent storage exhaustion, and lock crucial temporal fields.
                </p>
              </div>

              <div className="bg-slate-900/80 p-4 rounded-lg border border-slate-800/80 shadow-md">
                <h4 className="text-sm font-semibold text-emerald-300 mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  Temporal Constraints
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  The creation and modification timestamps (<code className="bg-slate-950 px-1 py-0.5 rounded text-emerald-400">createdAt</code> & <code className="bg-slate-950 px-1 py-0.5 rounded text-emerald-400">updatedAt</code>) are evaluated directly against the trusted Firestore server instance date (<code className="bg-slate-950 px-1 py-0.5 rounded text-emerald-400">request.time</code>).
                </p>
              </div>

              <div className="bg-slate-900/80 p-4 rounded-lg border border-slate-800/80 shadow-md">
                <h4 className="text-sm font-semibold text-sky-300 mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-sky-500"></span>
                  Split PII Isolation
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Personal records and transactional details are separated within user-centric isolated collections, enforcing absolute privacy blocks on third-party scrapers.
                </p>
              </div>
            </div>

            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800/80">
              <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
                <div className="flex items-center gap-2">
                  <FileText className="text-slate-400 h-4 w-4" />
                  <span className="text-xs font-mono text-slate-300">Quick Reference: rules_version = '2'</span>
                </div>
                <button
                  id="copy-quick-rules-btn"
                  onClick={() => {
                    const rules = flutterFiles.find(f => f.name === 'firestore.rules')?.content || '';
                    navigator.clipboard.writeText(rules);
                  }}
                  className="text-[10px] font-semibold text-indigo-400 hover:text-indigo-300 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Copy className="h-3 w-3" /> Copy Full Rules
                </button>
              </div>
              <pre className="font-mono text-[11px] text-slate-400 leading-normal max-h-60 overflow-y-auto p-2 bg-slate-950 rounded select-text">
                {flutterFiles.find(f => f.name === 'firestore.rules')?.content}
              </pre>
            </div>
          </div>
        )}

        {activeTab === 'setup' && (
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-900/10">
            <div>
              <h3 className="text-lg font-display font-medium text-white mb-2">Local Development & Cloud Deployment Guide</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Follow these simple steps to hook this codebase up with your Firebase console, deploy rules, build models, and launch your mobile app locally on Android, iOS, or macOS/Windows.
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-slate-900/40 p-4 rounded-lg border border-slate-800">
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-xs">1</div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Initialize Flutter Project</h4>
                </div>
                <p className="text-xs text-slate-400 mb-3 pl-7">
                  Create a new Flutter project in your local terminal and replace files with the Clean Architecture code from this developer hub.
                </p>
                <div className="bg-slate-950 p-2.5 rounded font-mono text-[11px] text-indigo-300 border border-slate-800 pl-7 select-all">
                  flutter create --org com.nikhil expense_tracker_m3<br/>
                  cd expense_tracker_m3<br/>
                  # Paste your pubspec.yaml and source files
                </div>
              </div>

              <div className="bg-slate-900/40 p-4 rounded-lg border border-slate-800">
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-xs">2</div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Configure Firebase Console</h4>
                </div>
                <ul className="list-disc list-inside text-xs text-slate-400 pl-7 space-y-2">
                  <li>Go to the <a href="https://console.firebase.google.com" target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline">Firebase Console</a> and click <strong>Add Project</strong>.</li>
                  <li>Enable <strong>Authentication</strong> (Email/Password & Google Sign-In) and <strong>Cloud Firestore</strong> (choose your closest server region).</li>
                  <li>In project settings, add an <strong>Android Application</strong> (package: <code className="bg-slate-950 px-1 rounded">com.nikhil.expense_tracker_m3</code>) and download the <code className="bg-slate-950 px-1 rounded">google-services.json</code> into <code className="font-mono text-slate-300">android/app/</code>.</li>
                  <li>Add an <strong>iOS Application</strong>, download <code className="bg-slate-950 px-1 rounded">GoogleService-Info.plist</code>, and drag it into Xcode under <code className="font-mono text-slate-300">Runner/</code>.</li>
                </ul>
              </div>

              <div className="bg-slate-900/40 p-4 rounded-lg border border-slate-800">
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-xs">3</div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Deploy Rules and Generate Code</h4>
                </div>
                <p className="text-xs text-slate-400 mb-3 pl-7">
                  Run the Firebase CLI to deploy security configurations and run build_runner to generate freezed immutable classes.
                </p>
                <div className="bg-slate-950 p-2.5 rounded font-mono text-[11px] text-indigo-300 border border-slate-800 pl-7 select-all">
                  npm install -g firebase-tools<br/>
                  firebase login<br/>
                  firebase init firestore<br/>
                  # Paste rules and index JSON from files, then deploy:<br/>
                  firebase deploy --only firestore<br/>
                  <br/>
                  # Generate Dart Model serializers:<br/>
                  flutter pub get<br/>
                  dart run build_runner build --delete-conflicting-outputs
                </div>
              </div>

              <div className="bg-slate-900/40 p-4 rounded-lg border border-slate-800">
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-xs">4</div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Run Mobile Application</h4>
                </div>
                <p className="text-xs text-slate-400 mb-3 pl-7">
                  Connect your simulator or physical phone and run:
                </p>
                <div className="bg-slate-950 p-2.5 rounded font-mono text-[11px] text-indigo-300 border border-slate-800 pl-7 select-all">
                  flutter doctor  # Verify devices are connected<br/>
                  flutter run
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
