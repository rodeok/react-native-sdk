import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    StyleSheet,
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    Image,
} from 'react-native';
import { Svg, Path, Line, Polygon } from 'react-native-svg';
import { Message, ChatConfigResponse, RaggedConfig } from './types';

interface ChatWindowProps {
    onClose: () => void;
    config: RaggedConfig;
    serverConfig: ChatConfigResponse | null;
    messages: Message[];
    isLoading: boolean;
    onSendMessage: (msg: string) => void;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({
    onClose,
    config,
    serverConfig,
    messages,
    isLoading,
    onSendMessage,
}) => {
    const [inputText, setInputText] = useState('');
    const scrollViewRef = useRef<ScrollView>(null);

    const primaryColor =
        serverConfig?.settings?.primaryColor || config.primaryColor || '#3b82f6';
    const chatTitle = serverConfig?.name || 'AI Agent';
    const welcomeMessage = serverConfig?.settings?.welcomeMessage || 'How can I help you?';
    const placeholderText = serverConfig?.settings?.placeholder || 'Type your message here...';

    useEffect(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
    }, [messages, isLoading]);

    const handleSend = () => {
        if (inputText.trim() && !isLoading) {
            onSendMessage(inputText.trim());
            setInputText('');
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.container}
        >
            <View style={styles.header}>
                <View style={styles.headerLeft}>
                    <View style={styles.avatar}>
                        {serverConfig?.settings?.brandLogo ? (
                            <Image
                                source={{ uri: serverConfig.settings.brandLogo }}
                                style={{ width: '100%', height: '100%', borderRadius: 16 }}
                                resizeMode="cover"
                            />
                        ) : (
                            <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2">
                                <Path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                            </Svg>
                        )}
                    </View>
                    <View>
                        <Text style={styles.title}>{chatTitle}</Text>
                        <Text style={styles.status}>ONLINE</Text>
                    </View>
                </View>
                <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                    <Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2">
                        <Line x1="18" y1="6" x2="6" y2="18" />
                        <Line x1="6" y1="6" x2="18" y2="18" />
                    </Svg>
                </TouchableOpacity>
            </View>

            <ScrollView
                ref={scrollViewRef}
                style={styles.messagesContainer}
                contentContainerStyle={styles.messagesContent}
            >
                {messages.length === 0 ? (
                    <View style={styles.emptyState}>
                        <View style={styles.emptyIcon}>
                            <Svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#71717a" strokeWidth="2">
                                <Path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                            </Svg>
                        </View>
                        <Text style={styles.emptyTitle}>{welcomeMessage}</Text>
                    </View>
                ) : (
                    messages.map((msg, index) => (
                        <View
                            key={index}
                            style={[
                                styles.messageRow,
                                msg.role === 'user' ? styles.userRow : styles.assistantRow,
                            ]}
                        >
                            <View
                                style={[
                                    styles.messageBubble,
                                    msg.role === 'user' ? { backgroundColor: primaryColor } : styles.assistantBubble,
                                ]}
                            >
                                <Text
                                    style={[
                                        styles.messageText,
                                        msg.role === 'user' ? styles.userText : styles.assistantText,
                                    ]}
                                >
                                    {msg.content}
                                </Text>
                            </View>
                        </View>
                    ))
                )}
                {isLoading && (
                    <View style={[styles.messageRow, styles.assistantRow]}>
                        <View style={[styles.messageBubble, styles.assistantBubble]}>
                            <ActivityIndicator color="#fff" size="small" />
                        </View>
                    </View>
                )}
            </ScrollView>

            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder={placeholderText}
                    placeholderTextColor="#52525b"
                    value={inputText}
                    onChangeText={setInputText}
                    onSubmitEditing={handleSend}
                    returnKeyType="send"
                />
                <TouchableOpacity
                    style={[styles.sendBtn, { backgroundColor: primaryColor, opacity: isLoading || !inputText.trim() ? 0.5 : 1 }]}
                    onPress={handleSend}
                    disabled={isLoading || !inputText.trim()}
                >
                    <Text style={styles.sendBtnText}>Send</Text>
                    <Svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                        <Line x1="22" y1="2" x2="11" y2="13" />
                        <Polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </Svg>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'rgba(9, 9, 11, 0.95)',
        borderRadius: 24,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(0,0,0,0.1)',
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatar: {
        width: 32,
        height: 32,
        backgroundColor: '#f4f4f5',
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    title: {
        fontWeight: '700',
        fontSize: 14,
        color: 'black',
    },
    status: {
        fontSize: 10,
        fontWeight: '700',
        color: '#71717a',
        marginTop: 2,
    },
    closeBtn: {
        padding: 8,
    },
    messagesContainer: {
        flex: 1,
    },
    messagesContent: {
        padding: 16,
        gap: 16,
    },
    emptyState: {
        alignItems: 'center',
        paddingTop: 40,
    },
    emptyIcon: {
        width: 64,
        height: 64,
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    emptyTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#e4e4e7',
        textAlign: 'center',
    },
    messageRow: {
        flexDirection: 'row',
        marginBottom: 16,
    },
    userRow: {
        justifyContent: 'flex-end',
    },
    assistantRow: {
        justifyContent: 'flex-start',
    },
    messageBubble: {
        maxWidth: '85%',
        padding: 14,
        borderRadius: 16,
    },
    assistantBubble: {
        backgroundColor: 'rgba(39, 39, 42, 0.8)',
        borderTopLeftRadius: 4,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    messageText: {
        fontSize: 14,
        lineHeight: 20,
        fontWeight: '500',
    },
    userText: {
        color: 'white',
    },
    assistantText: {
        color: '#fafafa',
    },
    inputContainer: {
        flexDirection: 'row',
        padding: 16,
        backgroundColor: 'rgba(24, 24, 27, 0.5)',
        borderTopWidth: 1,
        borderTopColor: 'rgba(255,255,255,0.05)',
    },
    input: {
        flex: 1,
        backgroundColor: 'rgba(39, 39, 42, 0.5)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        borderRadius: 16,
        paddingHorizontal: 16,
        paddingVertical: 12,
        color: 'white',
        fontSize: 14,
        marginRight: 10,
    },
    sendBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 16,
        justifyContent: 'center',
    },
    sendBtnText: {
        color: 'white',
        fontWeight: '600',
        marginRight: 6,
    },
});
