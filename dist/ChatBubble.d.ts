import React from 'react';
import { ChatConfigResponse, RaggedConfig } from './types';
interface ChatBubbleProps {
    onPress: () => void;
    isOpen: boolean;
    config: RaggedConfig;
    serverConfig: ChatConfigResponse | null;
}
export declare const ChatBubble: React.FC<ChatBubbleProps>;
export {};
