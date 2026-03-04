
import React, { useState, useRef, useEffect } from 'react';
import api from '../services/api';
import { Send, Mic, Volume2 } from 'lucide-react';
// import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';

const Chatbot = () => {
    const [messages, setMessages] = useState([
        { text: "Namaste! I am Kisan AI. Ask me anything about government schemes.", sender: "bot" }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    // const { transcript, listening, resetTranscript, browserSupportsSpeechRecognition } = useSpeechRecognition();

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMessage = { text: input, sender: 'user' };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setLoading(true);

        try {
            const { data } = await api.post('/chat', { message: input });
            setMessages(prev => [...prev, { text: data.reply, sender: 'bot' }]);
        } catch (error) {
            setMessages(prev => [...prev, { text: "Sorry, I am having trouble connecting. Please try again.", sender: 'bot' }]);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') handleSend();
    };

    return (
        <div className="container mx-auto p-4 max-w-2xl h-[calc(100vh-80px)] flex flex-col">
            <h1 className="text-2xl font-bold text-green-700 mb-4 text-center">Kisan AI Assistant</h1>

            <div className="flex-grow bg-white rounded-lg shadow-md p-4 overflow-y-auto border border-gray-200 mb-4">
                {messages.map((msg, index) => (
                    <div key={index} className={`mb-4 flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[80%] p-3 rounded-lg ${msg.sender === 'user'
                                ? 'bg-green-600 text-white rounded-br-none'
                                : 'bg-gray-100 text-gray-800 rounded-bl-none'
                            }`}>
                            {msg.text}
                        </div>
                    </div>
                ))}
                {loading && (
                    <div className="flex justify-start">
                        <div className="bg-gray-100 p-3 rounded-lg rounded-bl-none italic text-gray-500">
                            Thinking...
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <div className="flex items-center gap-2">
                <button className="p-3 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-700">
                    <Mic size={20} />
                </button>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type your question..."
                    className="flex-grow p-3 border rounded-full focus:ring-2 focus:ring-green-500 outline-none"
                    disabled={loading}
                />
                <button
                    onClick={handleSend}
                    disabled={loading}
                    className="p-3 rounded-full bg-green-600 hover:bg-green-700 text-white disabled:bg-green-400"
                >
                    <Send size={20} />
                </button>
            </div>
        </div>
    );
};

export default Chatbot;
