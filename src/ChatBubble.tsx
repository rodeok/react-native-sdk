import React from 'react';
import { TouchableOpacity, StyleSheet, View, Image } from 'react-native';
import { Svg, Path, Rect, Line } from 'react-native-svg';
import { ChatConfigResponse, RaggedConfig } from './types';

interface ChatBubbleProps {
    onPress: () => void;
    isOpen: boolean;
    config: RaggedConfig;
    serverConfig: ChatConfigResponse | null;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({
    onPress,
    isOpen,
    config,
    serverConfig,
}) => {
    const primaryColor =
        serverConfig?.settings?.primaryColor || config.primaryColor || '#000000';
    const shape = serverConfig?.settings?.widgetShape || config.widgetShape || 'circle';
    const size = serverConfig?.settings?.widgetSize || config.widgetSize || 'medium';

    const getSize = () => {
        switch (size) {
            case 'small':
                return 48;
            case 'large':
                return 68;
            case 'medium':
            default:
                return 56;
        }
    };

    const bubbleSize = getSize();
    const iconSize = size === 'small' ? 24 : size === 'large' ? 32 : 28;

    const styles = StyleSheet.create({
        bubble: {
            width: bubbleSize,
            height: bubbleSize,
            backgroundColor: isOpen ? '#000000' : primaryColor,
            justifyContent: 'center',
            alignItems: 'center',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 4,
            elevation: 5,
        },
        circle: {
            borderRadius: bubbleSize / 2,
        },
        roundedSquare: {
            borderRadius: 16,
        },
    });

    return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={onPress}
            style={[
                styles.bubble,
                shape === 'circle' ? styles.circle : styles.roundedSquare,
            ]}
        >
            {isOpen ? (
                <Svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <Line x1="18" y1="6" x2="6" y2="18" />
                    <Line x1="6" y1="6" x2="18" y2="18" />
                </Svg>
            ) : serverConfig?.settings?.brandLogo ? (
                <Image
                    source={{ uri: serverConfig.settings.brandLogo }}
                    style={{ width: iconSize, height: iconSize, borderRadius: iconSize / 2 }}
                    resizeMode="cover"
                />
            ) : (
                <Svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <Path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </Svg>
            )}
        </TouchableOpacity>
    );
};
