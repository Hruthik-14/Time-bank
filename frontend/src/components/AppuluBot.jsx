import { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, ChevronDown, Mic, MicOff, Globe } from 'lucide-react';

const BOT_NAME = 'Appulu';

/* ─────────────────────────────────────────────────────────
   Supported voice languages
───────────────────────────────────────────────────────── */
const LANGUAGES = [
    { code: 'en-US',  label: 'English',    flag: '🇺🇸' },
    { code: 'te-IN',  label: 'Telugu',     flag: '🇮🇳' },
    { code: 'hi-IN',  label: 'Hindi',      flag: '🇮🇳' },
    { code: 'ta-IN',  label: 'Tamil',      flag: '🇮🇳' },
    { code: 'kn-IN',  label: 'Kannada',    flag: '🇮🇳' },
    { code: 'ml-IN',  label: 'Malayalam',  flag: '🇮🇳' },
    { code: 'mr-IN',  label: 'Marathi',    flag: '🇮🇳' },
    { code: 'es-ES',  label: 'Spanish',    flag: '🇪🇸' },
    { code: 'fr-FR',  label: 'French',     flag: '🇫🇷' },
    { code: 'de-DE',  label: 'German',     flag: '🇩🇪' },
    { code: 'ar-SA',  label: 'Arabic',     flag: '🇸🇦' },
    { code: 'zh-CN',  label: 'Chinese',    flag: '🇨🇳' },
    { code: 'ja-JP',  label: 'Japanese',   flag: '🇯🇵' },
];

/* ─────────────────────────────────────────────────────────
   Bot knowledge base
───────────────────────────────────────────────────────── */
function getBotReply(msg) {
    const t = msg.toLowerCase().trim();

    if (t.match(/hi|hello|hey|namaste|hola|bonjour|hallo|vanakkam|namas|salam/))
        return `Hi there! I'm ${BOT_NAME} 🤖 — your Time Bank AI assistant. How can I help you today?`;

    if (t.match(/balance|credit|hour|balance|saldo|solde|guthaben/))
        return `Your time credits are shown on the Dashboard. You start with 0 hours and earn by offering services. The Credit Guard prevents your balance from dropping below -5 hrs.`;

    if (t.match(/marketplace|post|offer|service|marché|marktplatz/))
        return `Head to the Marketplace to browse or list services! Click "New Post", choose Help Offered or Help Needed, set the hours, and publish it.`;

    if (t.match(/transfer|send|pay|enviar|envoyer|senden/))
        return `To transfer credits, go to Marketplace and click "Send X hr" on any post (that isn't yours).`;

    if (t.match(/credit guard|negative|minus|debt|limit/))
        return `The Credit Guard prevents any user from going below -5 hours total, keeping the ecosystem fair for everyone.`;

    if (t.match(/skill|skills|compétence|fähigkeit/))
        return `Your skills are listed on the Dashboard. Add them during registration (e.g., Coding, Design, Teaching).`;

    if (t.match(/search|find|chercher|suchen/))
        return `Use the 🔍 search bar in the navbar or on the Marketplace page to filter posts by keyword instantly!`;

    if (t.match(/voice|speak|microphone|mic|language|lang/))
        return `I support voice input in 13 languages! 🎤 Just click the mic button, select your language from the dropdown, speak — and I'll understand you!`;

    if (t.match(/appulu|who are you|your name/))
        return `I'm ${BOT_NAME}! 🤖 Your multilingual Time Bank AI assistant. I understand English, Telugu, Hindi, Tamil, Spanish, French, and more. Just speak or type!`;

    if (t.match(/logout|sign out|cerrar|déconnect/))
        return `You can log out anytime using the Logout button in the top navbar.`;

    if (t.match(/register|sign up|account|compte|registrieren/))
        return `Click "Sign up" on the login page and fill in your username, password and skills. Done in seconds!`;

    if (t.match(/thank|thanks|thx|merci|danke|gracias/))
        return `You're welcome! Feel free to ask me anything else 🙂`;

    if (t.match(/help|what can you do|aide|hilfe|ayuda/))
        return `I can help you with:\n• Time credits & balance\n• Marketplace & posts\n• Transferring hours\n• The Credit Guard\n• Voice input in 13 languages 🎤\n• Searching for services\n\nJust ask!`;

    return `I'm not sure about that. Try asking about credits, marketplace, transfers, or say "help" to see what I can do! 🤖`;
}

/* ─────────────────────────────────────────────────────────
   Component
───────────────────────────────────────────────────────── */
export default function AppuluBot() {
    const [open,      setOpen]      = useState(false);
    const [messages,  setMessages]  = useState([
        { from: 'bot', text: `Hey! I'm ${BOT_NAME} 🤖 — your multilingual Time Bank AI assistant. Type or 🎤 speak to me!` }
    ]);
    const [input,     setInput]     = useState('');
    const [typing,    setTyping]    = useState(false);
    const [listening, setListening] = useState(false);
    const [lang,      setLang]      = useState('en-US');
    const [showLangs, setShowLangs] = useState(false);
    const [voiceErr,  setVoiceErr]  = useState('');
    const bottomRef   = useRef(null);
    const recognitionRef = useRef(null);

    useEffect(() => {
        if (open) bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, open, typing]);

    /* ── Send message ── */
    const sendMessage = (text) => {
        const trimmed = (text || input).trim();
        if (!trimmed) return;
        setMessages(prev => [...prev, { from: 'user', text: trimmed }]);
        setInput('');
        setTyping(true);
        setTimeout(() => {
            setTyping(false);
            setMessages(prev => [...prev, { from: 'bot', text: getBotReply(trimmed) }]);
        }, 850);
    };

    const handleKey = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
    };

    /* ── Voice recognition ── */
    const startListening = () => {
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SR) {
            setVoiceErr('Voice recognition not supported in this browser.');
            return;
        }
        setVoiceErr('');
        const rec = new SR();
        rec.lang = lang;
        rec.continuous = false;
        rec.interimResults = false;

        rec.onstart  = () => setListening(true);
        rec.onend    = () => setListening(false);
        rec.onerror  = (e) => { setListening(false); setVoiceErr(`Mic error: ${e.error}`); };
        rec.onresult = (e) => {
            const transcript = e.results[0][0].transcript;
            setInput(transcript);
            // Auto-send after a brief delay so user can see the transcript
            setTimeout(() => sendMessage(transcript), 300);
        };

        recognitionRef.current = rec;
        rec.start();
    };

    const stopListening = () => {
        recognitionRef.current?.stop();
        setListening(false);
    };

    const currentLang = LANGUAGES.find(l => l.code === lang);

    return (
        <>
            {/* ── Floating Button ── */}
            <button
                id="appulu-bot-btn"
                onClick={() => setOpen(o => !o)}
                title="Chat with Appulu"
                className={`bot-pulse fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform`}
                style={{ background: 'var(--accent)', color: '#000' }}
            >
                {open ? <ChevronDown size={22} /> : <Bot size={22} />}
            </button>

            {/* ── Chat Window ── */}
            {open && (
                <div
                    id="appulu-chat-window"
                    className="fixed bottom-24 right-6 z-50 w-[340px] flex flex-col rounded-2xl overflow-hidden shadow-2xl border border-slate-200 bg-white"
                    style={{ maxHeight: '520px' }}
                >
                    {/* Header */}
                    <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-slate-50">
                        <div className="flex items-center gap-2">
                            <div className="w-9 h-9 rounded-full flex items-center justify-center bg-[#8B5E3C]/10 border border-[#8B5E3C]/20">
                                <Bot size={17} className="text-[#8B5E3C]" />
                            </div>
                            <div>
                                <p className="text-slate-900 text-sm font-semibold">{BOT_NAME}</p>
                                <p className="text-[10px] text-[#8B5E3C] font-bold uppercase tracking-widest">
                                    AI Assistant • {currentLang?.flag} {currentLang?.label}
                                </p>
                            </div>
                        </div>
                        <button onClick={() => setOpen(false)} className="text-slate-400 hover:text-slate-900 transition-colors">
                            <X size={18} />
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-white" style={{ maxHeight: '320px' }}>
                        {messages.map((m, i) => (
                            <div key={i} className={`bot-msg flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[86%] px-3 py-2 rounded-xl text-sm whitespace-pre-wrap leading-relaxed ${
                                    m.from === 'user'
                                        ? 'text-white rounded-br-sm font-medium'
                                        : 'text-slate-700 rounded-bl-sm'
                                }`}
                                style={m.from === 'user'
                                    ? { background: 'var(--accent)' }
                                    : { background: '#f1f5f9', border: '1px solid #e2e8f0' }}>
                                    {m.text}
                                </div>
                            </div>
                        ))}
                        {typing && (
                            <div className="flex justify-start">
                                <div className="px-4 py-3 rounded-xl rounded-bl-sm flex gap-1 items-center bg-slate-100 border border-slate-200">
                                    <span className="typing-dot w-1.5 h-1.5 rounded-full bg-[#8B5E3C] inline-block" />
                                    <span className="typing-dot w-1.5 h-1.5 rounded-full bg-[#8B5E3C] inline-block" />
                                    <span className="typing-dot w-1.5 h-1.5 rounded-full bg-[#8B5E3C] inline-block" />
                                </div>
                            </div>
                        )}
                        <div ref={bottomRef} />
                    </div>

                    {/* Language Picker */}
                    <div className="px-3 pt-2 relative border-t border-slate-100">
                        <button
                            id="lang-picker-btn"
                            onClick={() => setShowLangs(s => !s)}
                            className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1.5 rounded-lg transition-colors hover:text-[#8B5E3C] bg-slate-50 border border-slate-200 text-slate-500"
                        >
                            <Globe size={12} /> {currentLang?.flag} {currentLang?.label} ▾
                        </button>

                        {showLangs && (
                            <div className="absolute bottom-10 left-3 z-10 rounded-xl overflow-hidden shadow-2xl grid grid-cols-2 gap-px bg-white border border-slate-200 w-[230px]">
                                {LANGUAGES.map(l => (
                                    <button
                                        key={l.code}
                                        onClick={() => { setLang(l.code); setShowLangs(false); }}
                                        className="flex items-center gap-2 px-3 py-2 text-xs text-left transition-colors hover:bg-slate-50 hover:text-slate-900"
                                        style={{
                                            color: lang === l.code ? '#8B5E3C' : '#64748b',
                                            background: lang === l.code ? '#f8fafc' : 'transparent'
                                        }}
                                    >
                                        {l.flag} {l.label}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Voice error */}
                    {voiceErr && (
                        <p className="text-xs text-red-400 px-3 pb-1">{voiceErr}</p>
                    )}

                    {/* Input Row */}
                    <div className="px-3 py-3 flex gap-2 bg-slate-50 border-t border-slate-100">
                        <input
                            id="appulu-input"
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            onKeyDown={handleKey}
                            placeholder="Ask Appulu anything..."
                            className="flex-1 rounded-xl px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none transition-all border border-slate-200 bg-white focus:border-[#8B5E3C]/50"
                        />

                        {/* Mic button */}
                        <button
                            id="appulu-mic-btn"
                            onClick={listening ? stopListening : startListening}
                            title={listening ? 'Stop' : `Speak (${currentLang?.label})`}
                            className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${listening ? 'mic-active' : ''}`}
                            style={listening
                                ? { background: 'var(--accent)', color: '#fff' }
                                : { background: '#f8fafc', border: '1px solid #e2e8f0', color: '#8B5E3C' }}
                        >
                            {listening ? <MicOff size={15} /> : <Mic size={15} />}
                        </button>

                        {/* Send button */}
                        <button
                            id="appulu-send-btn"
                            onClick={() => sendMessage()}
                            disabled={!input.trim()}
                            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-all disabled:opacity-30 disabled:cursor-not-allowed bg-[#8B5E3C] text-white"
                        >
                            <Send size={15} />
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}
