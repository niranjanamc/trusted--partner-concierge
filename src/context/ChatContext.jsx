import React, { createContext, useContext, useState, useCallback } from 'react';
import { trackEvent } from '../utils/analytics';

const ChatContext = createContext({
    isOpen: false,
    draftMessage: '',
    setDraftMessage: () => {},
    openChat: () => {},
    closeChat: () => {},
});

/**
 * Provides global controls to open/close the Monk concierge chat widget without DOM queries.
 */
export const ChatProvider = ({ children }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [draftMessage, setDraftMessage] = useState('');

    const openChat = useCallback((initialMessage = '') => {
        if (typeof initialMessage === 'string' && initialMessage.trim()) {
            setDraftMessage(initialMessage.trim());
        }
        setIsOpen(true);
        trackEvent('chat_open', { source: initialMessage ? 'cta_prefill' : 'widget_button' });
    }, []);

    const closeChat = useCallback(() => {
        setIsOpen(false);
    }, []);

    return (
        <ChatContext.Provider value={{ isOpen, draftMessage, setDraftMessage, openChat, closeChat }}>
            {children}
        </ChatContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useChat = () => useContext(ChatContext);
