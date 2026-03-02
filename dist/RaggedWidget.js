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
exports.RaggedWidget = void 0;
const react_1 = __importStar(require("react"));
const react_native_1 = require("react-native");
const ChatBubble_1 = require("./ChatBubble");
const ChatWindow_1 = require("./ChatWindow");
const { height: SCREEN_HEIGHT } = react_native_1.Dimensions.get('window');
const RaggedWidget = ({ config }) => {
    const [isOpen, setIsOpen] = (0, react_1.useState)(false);
    const [serverConfig, setServerConfig] = (0, react_1.useState)(null);
    const [messages, setMessages] = (0, react_1.useState)([]);
    const [isLoading, setIsLoading] = (0, react_1.useState)(false);
    const API_URL = config.apiUrl || 'https://ragflowdb.onrender.com/api';
    const fetchConfig = (0, react_1.useCallback)(async () => {
        try {
            const response = await fetch(`${API_URL}/chat/${config.subdomain}/config`);
            const data = await response.json();
            setServerConfig(data);
        }
        catch (error) {
            console.warn('[Ragged SDK] Failed to fetch config:', error);
        }
    }, [API_URL, config.subdomain]);
    (0, react_1.useEffect)(() => {
        fetchConfig();
    }, [fetchConfig]);
    const sendMessage = async (messageText) => {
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
        }
        catch (error) {
            console.warn('[Ragged SDK] Failed to send message:', error);
            setMessages(prev => [
                ...prev,
                { role: 'assistant', content: "Sorry, I'm having trouble connecting right now." },
            ]);
        }
        finally {
            setIsLoading(false);
        }
    };
    const toggleOpen = () => setIsOpen(!isOpen);
    return (<react_native_1.View style={styles.container} pointerEvents="box-none">
            {isOpen && (<react_native_1.View style={styles.chatWindowContainer}>
                    <ChatWindow_1.ChatWindow onClose={() => setIsOpen(false)} config={config} serverConfig={serverConfig} messages={messages} isLoading={isLoading} onSendMessage={sendMessage}/>
                </react_native_1.View>)}
            <react_native_1.View style={styles.bubbleContainer}>
                <ChatBubble_1.ChatBubble onPress={toggleOpen} isOpen={isOpen} config={config} serverConfig={serverConfig}/>
            </react_native_1.View>
        </react_native_1.View>);
};
exports.RaggedWidget = RaggedWidget;
const styles = react_native_1.StyleSheet.create({
    container: {
        ...react_native_1.StyleSheet.absoluteFillObject,
        zIndex: 999999,
        flexDirection: 'column',
        justifyContent: 'flex-end',
        alignItems: 'flex-end',
    },
    chatWindowContainer: {
        position: 'absolute',
        bottom: 96,
        right: 24,
        left: react_native_1.Platform.OS === 'web' ? undefined : 24,
        width: react_native_1.Platform.OS === 'web' ? 380 : 'auto',
        height: Math.min(SCREEN_HEIGHT - 140, 540),
        maxWidth: react_native_1.Platform.OS === 'web' ? undefined : 500,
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
