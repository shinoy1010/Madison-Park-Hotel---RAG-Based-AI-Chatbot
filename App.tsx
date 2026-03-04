
import React, { useState, useRef, useEffect } from 'react';
import Header from './components/Header';
import ChatBubble from './components/ChatBubble';
import InfoSidebar from './components/InfoSidebar';
import WorkflowIndicator from './components/WorkflowIndicator';
import QuickActions from './components/QuickActions';
import { Message, AppStatus, WorkflowState, WorkflowType } from './types';
import { getGeminiResponse } from './services/geminiService';
import { INITIAL_GREETING, WORKFLOW_CONFIGS } from './constants';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'initial',
      role: 'model',
      text: INITIAL_GREETING,
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [workflow, setWorkflow] = useState<WorkflowState>({
    type: null,
    currentStep: 0,
    totalSteps: 0,
    data: {}
  });

  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, status, workflow]);

  const startWorkflow = (type: WorkflowType) => {
    if (!type) return;
    const config = (WORKFLOW_CONFIGS as any)[type];
    const firstStep = config.steps[0];

    setWorkflow({
      type,
      currentStep: 1,
      totalSteps: config.totalSteps,
      data: {}
    });

    setMessages(prev => [...prev, {
      id: Date.now().toString(),
      role: 'model',
      text: firstStep.text,
      options: firstStep.options,
      timestamp: new Date(),
      isWorkflowStep: true
    }]);
  };

  const cancelWorkflow = () => {
    setWorkflow({ type: null, currentStep: 0, totalSteps: 0, data: {} });
    setMessages(prev => [...prev, {
      id: Date.now().toString(),
      role: 'model',
      text: "Of course. I have stepped back from that process. How else may I assist you?",
      timestamp: new Date()
    }]);
  };

  const handleSendMessage = async (text?: string, e?: React.FormEvent) => {
    e?.preventDefault();
    const finalInput = text || inputText;
    if (!finalInput.trim() || status === AppStatus.LOADING) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: finalInput.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');

    if (workflow.type) {
      const config = (WORKFLOW_CONFIGS as any)[workflow.type];
      const nextStepIndex = workflow.currentStep; // Index in config.steps is same as currentStep for next step
      const nextStepNumber = workflow.currentStep + 1;
      
      setStatus(AppStatus.LOADING);
      
      setTimeout(() => {
        if (nextStepNumber <= workflow.totalSteps) {
          const nextStep = config.steps[nextStepIndex];
          setMessages(prev => [...prev, {
            id: Date.now().toString(),
            role: 'model',
            text: nextStep.text,
            options: nextStep.options,
            timestamp: new Date(),
            isWorkflowStep: true
          }]);
          setWorkflow(prev => ({ ...prev, currentStep: nextStepNumber }));
          
          if (nextStepNumber === workflow.totalSteps) {
            setWorkflow({ type: null, currentStep: 0, totalSteps: 0, data: {} });
          }
        } else {
          setWorkflow({ type: null, currentStep: 0, totalSteps: 0, data: {} });
        }
        setStatus(AppStatus.IDLE);
      }, 800);
      
      return;
    }

    setStatus(AppStatus.LOADING);
    try {
      const history = messages.map(m => ({ role: m.role, text: m.text }));
      const { text: responseText, sources } = await getGeminiResponse(userMsg.text, history);
      
      const modelMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        sources: sources,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, modelMsg]);
      setStatus(AppStatus.IDLE);
    } catch (error) {
      console.error(error);
      setStatus(AppStatus.ERROR);
      const errorMsg: Message = {
        id: 'error',
        role: 'model',
        text: "I apologize, but I encountered an error. Please contact info@elevenmadisonpark.com for assistance.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMsg]);
      setStatus(AppStatus.IDLE);
    }
  };

  return (
    <div className="flex flex-col h-screen max-h-screen overflow-hidden bg-[#fcfbf7]">
      <Header />
      
      <main className="flex flex-1 overflow-hidden relative">
        <InfoSidebar />
        
        <div className="flex flex-col flex-1 relative h-full">
          <WorkflowIndicator state={workflow} onCancel={cancelWorkflow} />
          
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 md:p-8 space-y-4 scroll-smooth"
          >
            <div className="max-w-4xl mx-auto w-full">
              {messages.map((msg, index) => (
                <React.Fragment key={msg.id}>
                  <ChatBubble 
                    message={msg} 
                    onOptionClick={(opt) => handleSendMessage(opt)}
                  />
                  {index === 0 && messages.length === 1 && (
                    <QuickActions onAction={startWorkflow} disabled={status === AppStatus.LOADING} />
                  )}
                </React.Fragment>
              ))}
              
              {status === AppStatus.LOADING && (
                <div className="flex justify-start mb-6 animate-pulse">
                  <div className="bg-white text-slate-400 px-5 py-4 rounded-lg border border-slate-100 rounded-bl-none shadow-sm text-sm italic">
                    {workflow.type ? 'The Concierge is processing your request...' : 'The Concierge is consulting our latest records...'}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="w-full bg-white border-t border-slate-200 p-4 md:p-6 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
            <form 
              onSubmit={(e) => handleSendMessage(undefined, e)}
              className="max-w-4xl mx-auto flex items-center gap-3 md:gap-4"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={workflow.type ? "Please select an option or reply..." : "How can we assist you?"}
                className="flex-1 bg-slate-50 border border-slate-200 rounded-full px-6 py-3 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2c3e2d]/20 focus:border-[#2c3e2d] transition-all"
                disabled={status === AppStatus.LOADING}
              />
              <button
                type="submit"
                disabled={!inputText.trim() || status === AppStatus.LOADING}
                className="bg-[#2c3e2d] text-[#fcfbf7] p-3 rounded-full hover:bg-[#1a261b] transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                </svg>
              </button>
            </form>
            <p className="text-center text-[10px] text-slate-400 mt-4 uppercase tracking-[0.2em]">
              Eleven Madison Park Digital Concierge — Celebrations & Hospitality
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
