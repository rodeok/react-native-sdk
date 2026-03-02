import React from 'react';
import { Message, ChatConfigResponse, RaggedConfig } from './types';
interface ChatWindowProps {
    onClose: () => void;
    config: RaggedConfig;
    serverConfig: ChatConfigResponse | null;
    messages: Message[];
    isLoading: boolean;
    onSendMessage: (msg: string) => void;
}
export declare const ChatWindow: React.FC<ChatWindowProps>;
export {};
