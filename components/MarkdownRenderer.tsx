import React from 'react';

const MarkdownRenderer: React.FC<{ content: string }> = ({ content }) => {
  // Simple regex-based formatter for demonstration (since we can't use external markdown libs easily without npm install)
  // In a real production app, use 'react-markdown'
  
  const formatText = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, index) => {
      // Headers
      if (line.startsWith('### ')) return <h3 key={index} className="text-xl font-bold text-indigo-400 mt-6 mb-2">{line.replace('### ', '')}</h3>;
      if (line.startsWith('## ')) return <h2 key={index} className="text-2xl font-bold text-indigo-300 mt-8 mb-3 border-b border-indigo-900 pb-2">{line.replace('## ', '')}</h2>;
      if (line.startsWith('**') && line.endsWith('**')) return <strong key={index} className="block mt-4 text-white text-lg">{line.replace(/\*\*/g, '')}</strong>;
      
      // List items
      if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
        return <li key={index} className="ml-4 list-disc text-slate-300 mb-1">{line.replace(/^[-*]\s/, '')}</li>;
      }
      if (/^\d+\./.test(line.trim())) {
         return <div key={index} className="ml-4 text-slate-300 mb-1 font-medium">{line}</div>;
      }

      // Bold inside text
      const parts = line.split(/(\*\*.*?\*\*)/g);
      return (
        <p key={index} className="mb-2 text-slate-300 leading-relaxed">
          {parts.map((part, i) => {
             if (part.startsWith('**') && part.endsWith('**')) {
                 return <span key={i} className="font-bold text-indigo-200">{part.replace(/\*\*/g, '')}</span>
             }
             return part;
          })}
        </p>
      );
    });
  };

  return (
    <div className="prose prose-invert max-w-none">
      {formatText(content)}
    </div>
  );
};

export default MarkdownRenderer;
