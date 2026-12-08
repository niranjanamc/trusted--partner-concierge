import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';
import emailjs from '@emailjs/browser';
import styles from './ChatWidget.module.css';
import { sendMessageToMonk, initChat } from '../../services/geminiService';
import { useChat } from '../../context/ChatContext';
import { trackEvent } from '../../utils/analytics';

const isSafeUrl = (rawUrl) => {
    try {
        const trimmed = rawUrl.trim();
        if (trimmed.startsWith('mailto:') || trimmed.startsWith('tel:')) {
            return true;
        }
        const parsed = new URL(trimmed, 'https://voyagemonk.com');
        return parsed.protocol === 'https:' || parsed.protocol === 'http:';
    } catch {
        return false;
    }
};

/**
 * Safely parse inline markdown (**bold**, *italic*, [label](url)) into React nodes
 * without dangerouslySetInnerHTML.
 */
const renderInlineTokens = (line, lineKey) => {
    const tokenPattern = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*)/g;
    const parts = line.split(tokenPattern);

    return parts.map((part, idx) => {
        const key = `${lineKey}-${idx}`;
        if (part.startsWith('[') && part.includes('](') && part.endsWith(')')) {
            const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
            if (match && isSafeUrl(match[2])) {
                const isExternal = match[2].startsWith('http');
                return (
                    <a
                        key={key}
                        href={match[2].trim()}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        style={{ color: 'var(--color-navy)', textDecoration: 'underline' }}
                    >
                        {match[1]}
                    </a>
                );
            }
            return part;
        }
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
            return <strong key={key}>{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
            return <em key={key}>{part.slice(1, -1)}</em>;
        }
        return part;
    });
};

const formatMessage = (text) => {
    const paragraphs = String(text || '')
        .split('\n')
        .filter((p) => p.trim() !== '');

    return paragraphs.map((p, i) => (
        <p key={i}>{renderInlineTokens(p, i)}</p>
    ));
};

const ChatWidget = () => {
    const { isOpen, draftMessage: inputValue, setDraftMessage: setInputValue, openChat, closeChat } = useChat();
    const [messages, setMessages] = useState([
        {
            role: 'bot',
            text: 'Hi! I am Monk, your VoyageMonk concierge. How can I assist you with your travel or event plans today?',
        },
    ]);
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);
    const lastMessageTime = useRef(0);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        if (isOpen) {
            scrollToBottom();
        }
    }, [isOpen, messages]);

    useEffect(() => {
        if (isOpen) {
            initChat();
        }
    }, [isOpen]);

    const handleReportInquiry = async (args) => {
        const { customer_name, contact_info, inquiry_details } = args;

        try {
            await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                {
                    from_name: customer_name,
                    from_email: contact_info,
                    message: `Monk Chatbot Lead:\n\nContact Info: ${contact_info}\n\nInquiry Details: ${inquiry_details}`,
                    to_name: 'VoyageMonk Team',
                },
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY
            );
            trackEvent('lead_captured_monk', { source: 'chat_widget' });
            return { success: true, message: 'Email sent successfully to the owner.' };
        } catch (error) {
            console.error('FAILED to send email via EmailJS:', error);
            return { success: false, message: 'Failed to send email due to a system error.' };
        }
    };

    const handleSendMessage = async (e) => {
        e.preventDefault();

        if (!inputValue.trim()) return;

        const userMsg = inputValue.trim();

        if (userMsg.length > 1200) {
            setMessages((prev) => [...prev, { role: 'bot', text: 'Please keep your message under 1200 characters.' }]);
            return;
        }

        const now = Date.now();
        if (now - lastMessageTime.current < 3000) {
            setMessages((prev) => [
                ...prev,
                { role: 'bot', text: 'You are sending messages too quickly. Please wait a few seconds and try again.' },
            ]);
            return;
        }
        lastMessageTime.current = now;

        setInputValue('');
        setMessages((prev) => [...prev, { role: 'user', text: userMsg }]);
        setIsLoading(true);

        try {
            const botResponse = await sendMessageToMonk(userMsg, handleReportInquiry);
            setMessages((prev) => [...prev, { role: 'bot', text: botResponse }]);
        } catch (error) {
            console.error('Failed to send message to Monk:', error);
            setMessages((prev) => [
                ...prev,
                { role: 'bot', text: 'Sorry, something went wrong. Please try again in a moment.' },
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className={styles.chatContainer}>
            {!isOpen && (
                <button
                    type="button"
                    className={styles.chatButton}
                    onClick={() => openChat()}
                    aria-label="Open chat"
                >
                    <MessageSquare size={28} aria-hidden="true" />
                </button>
            )}

            {isOpen && (
                <div className={styles.chatWindow} role="dialog" aria-label="Monk Travel Concierge Chat">
                    <div className={styles.chatHeader}>
                        <div className={styles.headerInfo}>
                            <div className={styles.botAvatar} aria-hidden="true">M</div>
                            <div>
                                <p style={{ fontWeight: 700, margin: 0, color: 'inherit' }}>Monk</p>
                                <p>VoyageMonk Concierge</p>
                            </div>
                        </div>
                        <button
                            type="button"
                            className={styles.closeButton}
                            onClick={closeChat}
                            aria-label="Close chat"
                        >
                            <X size={20} aria-hidden="true" />
                        </button>
                    </div>

                    <div className={styles.chatBody} aria-live="polite">
                        {messages.map((msg, index) => (
                            <div
                                key={index}
                                className={`${styles.message} ${msg.role === 'user' ? styles.userMessage : styles.botMessage}`}
                            >
                                {msg.role === 'bot' ? formatMessage(msg.text) : msg.text}
                            </div>
                        ))}

                        {isLoading && (
                            <div className={styles.loadingIndicator} aria-label="Monk is typing">
                                <div className={styles.dot}></div>
                                <div className={styles.dot}></div>
                                <div className={styles.dot}></div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <form className={styles.chatFooter} onSubmit={handleSendMessage}>
                        <textarea
                            className={styles.input}
                            value={inputValue}
                            aria-label="Message to Monk concierge"
                            onChange={(e) => {
                                setInputValue(e.target.value);
                                e.target.style.height = 'inherit';
                                e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`;
                            }}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                                    e.preventDefault();
                                    handleSendMessage(e);
                                }
                            }}
                            placeholder="Type your message..."
                            disabled={isLoading}
                            rows={1}
                            maxLength={1200}
                        />
                        <button
                            type="submit"
                            className={styles.sendButton}
                            disabled={!inputValue.trim() || isLoading}
                            aria-label="Send message"
                        >
                            <Send size={18} aria-hidden="true" />
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
};

export default ChatWidget;
