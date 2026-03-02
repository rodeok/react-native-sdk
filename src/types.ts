export interface RaggedConfig {
    subdomain: string;
    apiUrl?: string;
    widgetShape?: 'circle' | 'rounded-square';
    widgetSize?: 'small' | 'medium' | 'large';
    primaryColor?: string;
}

export interface Message {
    role: 'user' | 'assistant';
    content: string;
}

export interface ChatConfigResponse {
    name: string;
    settings: {
        primaryColor: string;
        placeholder: string;
        welcomeMessage: string;
        widgetShape: 'circle' | 'rounded-square';
        widgetSize: 'small' | 'medium' | 'large';
        brandLogo?: string;
    };
}
