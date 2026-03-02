"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatWindow = void 0;
const react_1 = __importStar(require("react"));
const react_native_1 = require("react-native");
const react_native_svg_1 = require("react-native-svg");
const ChatWindow = ({ onClose, config, serverConfig, messages, isLoading, onSendMessage, }) => {
    const [inputText, setInputText] = (0, react_1.useState)('');
    const scrollViewRef = (0, react_1.useRef)(null);
    const primaryColor = serverConfig?.settings?.primaryColor || config.primaryColor || '#3b82f6';
    const chatTitle = serverConfig?.name || 'AI Agent';
    const welcomeMessage = serverConfig?.settings?.welcomeMessage || 'How can I help you?';
    const placeholderText = serverConfig?.settings?.placeholder || 'Type your message here...';
    (0, react_1.useEffect)(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
    }, [messages, isLoading]);
    const handleSend = () => {
        if (inputText.trim() && !isLoading) {
            onSendMessage(inputText.trim());
            setInputText('');
        }
    };
    return (<react_native_1.KeyboardAvoidingView behavior={react_native_1.Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
            <react_native_1.View style={styles.header}>
                <react_native_1.View style={styles.headerLeft}>
                    <react_native_1.View style={styles.avatar}>
                        {serverConfig?.settings?.brandLogo ? (<react_native_1.Image source={{ uri: serverConfig.settings.brandLogo }} style={{ width: '100%', height: '100%', borderRadius: 16 }} resizeMode="cover"/>) : (<react_native_svg_1.Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2">
                                <react_native_svg_1.Path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                            </react_native_svg_1.Svg>)}
                    </react_native_1.View>
                    <react_native_1.View>
                        <react_native_1.Text style={styles.title}>{chatTitle}</react_native_1.Text>
                        <react_native_1.Text style={styles.status}>ONLINE</react_native_1.Text>
                    </react_native_1.View>
                </react_native_1.View>
                <react_native_1.TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                    <react_native_svg_1.Svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2">
                        <react_native_svg_1.Line x1="18" y1="6" x2="6" y2="18"/>
                        <react_native_svg_1.Line x1="6" y1="6" x2="18" y2="18"/>
                    </react_native_svg_1.Svg>
                </react_native_1.TouchableOpacity>
            </react_native_1.View>

            <react_native_1.ScrollView ref={scrollViewRef} style={styles.messagesContainer} contentContainerStyle={styles.messagesContent}>
                {messages.length === 0 ? (<react_native_1.View style={styles.emptyState}>
                        <react_native_1.View style={styles.emptyIcon}>
                            <react_native_svg_1.Svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#71717a" strokeWidth="2">
                                <react_native_svg_1.Path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                            </react_native_svg_1.Svg>
                        </react_native_1.View>
                        <react_native_1.Text style={styles.emptyTitle}>{welcomeMessage}</react_native_1.Text>
                    </react_native_1.View>) : (messages.map((msg, index) => (<react_native_1.View key={index} style={[
                styles.messageRow,
                msg.role === 'user' ? styles.userRow : styles.assistantRow,
            ]}>
                            <react_native_1.View style={[
                styles.messageBubble,
                msg.role === 'user' ? { backgroundColor: primaryColor } : styles.assistantBubble,
            ]}>
                                <react_native_1.Text style={[
                styles.messageText,
                msg.role === 'user' ? styles.userText : styles.assistantText,
            ]}>
                                    {msg.content}
                                </react_native_1.Text>
                            </react_native_1.View>
                        </react_native_1.View>)))}
                {isLoading && (<react_native_1.View style={[styles.messageRow, styles.assistantRow]}>
                        <react_native_1.View style={[styles.messageBubble, styles.assistantBubble]}>
                            <react_native_1.ActivityIndicator color="#fff" size="small"/>
                        </react_native_1.View>
                    </react_native_1.View>)}
            </react_native_1.ScrollView>

            <react_native_1.View style={styles.inputContainer}>
                <react_native_1.TextInput style={styles.input} placeholder={placeholderText} placeholderTextColor="#52525b" value={inputText} onChangeText={setInputText} onSubmitEditing={handleSend} returnKeyType="send"/>
                <react_native_1.TouchableOpacity style={[styles.sendBtn, { backgroundColor: primaryColor, opacity: isLoading || !inputText.trim() ? 0.5 : 1 }]} onPress={handleSend} disabled={isLoading || !inputText.trim()}>
                    <react_native_1.Text style={styles.sendBtnText}>Send</react_native_1.Text>
                    <react_native_svg_1.Svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                        <react_native_svg_1.Line x1="22" y1="2" x2="11" y2="13"/>
                        <react_native_svg_1.Polygon points="22 2 15 22 11 13 2 9 22 2"/>
                    </react_native_svg_1.Svg>
                </react_native_1.TouchableOpacity>
            </react_native_1.View>
        </react_native_1.KeyboardAvoidingView>);
};
exports.ChatWindow = ChatWindow;
const styles = react_native_1.StyleSheet.create({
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
