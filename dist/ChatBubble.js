"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatBubble = void 0;
const react_1 = __importDefault(require("react"));
const react_native_1 = require("react-native");
const react_native_svg_1 = require("react-native-svg");
const ChatBubble = ({ onPress, isOpen, config, serverConfig, }) => {
    const primaryColor = serverConfig?.settings?.primaryColor || config.primaryColor || '#000000';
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
    const styles = react_native_1.StyleSheet.create({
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
    return (<react_native_1.TouchableOpacity activeOpacity={0.8} onPress={onPress} style={[
            styles.bubble,
            shape === 'circle' ? styles.circle : styles.roundedSquare,
        ]}>
            {isOpen ? (<react_native_svg_1.Svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <react_native_svg_1.Line x1="18" y1="6" x2="6" y2="18"/>
                    <react_native_svg_1.Line x1="6" y1="6" x2="18" y2="18"/>
                </react_native_svg_1.Svg>) : serverConfig?.settings?.brandLogo ? (<react_native_1.Image source={{ uri: serverConfig.settings.brandLogo }} style={{ width: iconSize, height: iconSize, borderRadius: iconSize / 2 }} resizeMode="cover"/>) : (<react_native_svg_1.Svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <react_native_svg_1.Path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </react_native_svg_1.Svg>)}
        </react_native_1.TouchableOpacity>);
};
exports.ChatBubble = ChatBubble;
