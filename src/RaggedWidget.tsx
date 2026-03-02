import React, { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet, Dimensions, Platform } from 'react-native';
import { ChatBubble } from './ChatBubble';
import { ChatWindow } from './ChatWindow';
import { RaggedConfig, ChatConfigResponse, Message } from './types';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

interface RaggedWidgetProps {
    config: RaggedConfig;
}

export const RaggedWidget: React.FC<RaggedWidgetProps> = ({ config }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [serverConfig, setServerConfig] = useState<ChatConfigResponse | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    const API_URL = config.apiUrl || 'https://ragflowdb.onrender.com/api';

    const fetchConfig = useCallback(async () => {
        try {
            const response = await fetch(`${API_URL}/chat/${config.subdomain}/config`);
            const data = await response.json();
            setServerConfig(data);
        } catch (error) {
            console.warn('[Ragged SDK] Failed to fetch config:', error);
        }
    }, [API_URL, config.subdomain]);

    useEffect(() => {
        fetchConfig();
    }, [fetchConfig]);

    const sendMessage = async (messageText: string) => {
        setMessages(prev => [...prev, { role: 'user', content: messageText }]);
        setIsLoading(true);

        try {
            const response = await fetch(`${API_URL}/chat/${config.subdomain}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: messageText, history: messages }),
            });
            const data = await response.json();
            setMessages(prev => [...prev, { role: 'assistant', content: data.response }]);
        } catch (error) {
            console.warn('[Ragged SDK] Failed to send message:', error);
            setMessages(prev => [
                ...prev,
                { role: 'assistant', content: "Sorry, I'm having trouble connecting right now." },
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    const toggleOpen = () => setIsOpen(!isOpen);

    return (
        <View style={styles.container} pointerEvents="box-none">
            {isOpen && (
                <View style={styles.chatWindowContainer}>
                    <ChatWindow
                        onClose={() => setIsOpen(false)}
                        config={config}
                        serverConfig={serverConfig}
                        messages={messages}
                        isLoading={isLoading}
                        onSendMessage={sendMessage}
                    />
                </View>
            )}
            <View style={styles.bubbleContainer}>
                <ChatBubble
                    onPress={toggleOpen}
                    isOpen={isOpen}
                    config={config}
                    serverConfig={serverConfig}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        zIndex: 999999,
        flexDirection: 'column',
        justifyContent: 'flex-end',
        alignItems: 'flex-end',
    },
    chatWindowContainer: {
        position: 'absolute',
        bottom: 96,
        right: 24,
        left: Platform.OS === 'web' ? undefined : 24,
        width: Platform.OS === 'web' ? 380 : 'auto',
        height: Math.min(SCREEN_HEIGHT - 140, 540),
        maxWidth: Platform.OS === 'web' ? undefined : 500,
        backgroundColor: 'transparent',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 20 },
        shadowOpacity: 0.4,
        shadowRadius: 25,
        elevation: 10,
        borderRadius: 24,
    },
    bubbleContainer: {
        position: 'absolute',
        bottom: 24,
        right: 24,
    },
});
