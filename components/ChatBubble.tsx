
import React from 'react';
import { Message } from '../types';

interface ChatBubbleProps {
  message: Message;
  onOptionClick?: (option: string) => void;
}

const ChatBubble: React.FC<ChatBubbleProps> = ({ message, onOptionClick }) => {
  const isModel = message.role === 'model';

  return (
    <div className={`flex w-full mb-6 ${isModel ? 'justify-start' : 'justify-end animate-fade-in'}`}>
      <div className={`max-w-[85%] md:max-w-[70%] px-5 py-4 rounded-lg shadow-sm transition-all ${
        isModel 
          ? 'bg-white text-slate-800 border border-slate-100 rounded-bl-none' 
          : 'bg-[#2c3e2d] text-[#fcfbf7] rounded-br-none'
      }`}>
        <div className="text-sm md:text-base leading-relaxed whitespace-pre-wrap">
          {message.text}
        </div>

        {isModel && message.options && message.options.length > 0 && (
          <div className="mt-4 flex flex-col gap-2">
            {message.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => onOptionClick?.(option)}
                className="text-left px-4 py-2 text-xs md:text-sm border border-slate-200 rounded-md hover:border-[#2c3e2d] hover:bg-slate-50 transition-colors text-slate-700 font-medium"
              >
                {option}
              </button>
            ))}
          </div>
        )}
        
        {isModel && message.sources && message.sources.length > 0 && (
          <div className="mt-4 pt-3 border-t border-slate-100">
            <p className="text-[10px] uppercase tracking-widest text-slate-400 mb-2">Sources</p>
            <div className="flex flex-wrap gap-2">
              {message.sources.map((source, idx) => (
                <a 
                  key={idx}
                  href={source.uri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-[#2c3e2d] hover:underline bg-slate-50 px-2 py-1 rounded border border-slate-100 flex items-center gap-1 max-w-full truncate"
                  title={source.title}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3 flex-shrink-0">
                    <path fillRule="evenodd" d="M4.25 5.5a.75.75 0 00-.75.75v8.5c0 .414.336.75.75.75h8.5a.75.75 0 00.75-.75v-4a.75.75 0 011.5 0v4A2.25 2.25 0 0112.75 17h-8.5A2.25 2.25 0 012 14.75v-8.5A2.25 2.25 0 014.25 4h5a.75.75 0 010 1.5h-5z" clipRule="evenodd" />
                    <path fillRule="evenodd" d="M6.194 12.753a.75.75 0 001.06.053L13 7.044V10a.75.75 0 001.5 0V5.25a.75.75 0 00-.75-.75H9a.75.75 0 000 1.5h2.956l-5.815 5.688a.75.75 0 00.053 1.065z" clipRule="evenodd" />
                  </svg>
                  <span className="truncate">{source.title}</span>
                </a>
              ))}
            </div>
          </div>
        )}

        <div className={`text-[10px] mt-2 opacity-50 uppercase tracking-tighter ${isModel ? 'text-left' : 'text-right'}`}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
};

export default ChatBubble;
