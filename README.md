# React Native Ragged Chat SDK

`react-native-ragged-chat` is a React Native and Expo compatible SDK for embedding a customizable Ragged Chat widget into your mobile and web applications.

## Installation

Install the package via npm or yarn:

```bash
npm install react-native-ragged-chat
# or
yarn add react-native-ragged-chat
```

Make sure you also install the required peer dependencies and regular dependencies if they are not already installed in your project:

```bash
npm install react-native-safe-area-context react-native-svg react-native-webview
# or
yarn add react-native-safe-area-context react-native-svg react-native-webview
```

If you are using **Expo**, be sure to install these peer dependencies using `expo install`:
```bash
npx expo install react-native-safe-area-context react-native-svg react-native-webview
```

## Usage

Import the `RaggedWidget` component and place it near the top level of your application or within the screen where you want the chat widget to appear. The component renders an absolute overlaid widget (floating action button) that can be toggled to open the chat window.

```tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { RaggedWidget } from 'react-native-ragged-chat';

export default function App() {
  return (
    <View style={styles.container}>
      {/* Your app content goes here */}
      
      {/* Ragged Widget Configuration */}
      <RaggedWidget
        config={{
          subdomain: 'your-subdomain', // Replace with your actual Ragged subdomain
          // Optional layout configurations:
          // primaryColor: '#000000',
          // widgetShape: 'circle', // 'circle' | 'rounded-square'
          // widgetSize: 'medium', // 'small' | 'medium' | 'large'
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
```

## Configuration API (`RaggedConfig`)

The `RaggedWidget` requires a `config` prop of type `RaggedConfig` which configures initial settings and how it connects to your backend services.

| Property | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `subdomain` | `string` | **Yes** | The unique subdomain for your Ragged chat instance. |
| `apiUrl` | `string` | No | Overrides the default API URL (defaults to `https://ragflowdb.onrender.com/api`). |
| `widgetShape` | `'circle'` \| `'rounded-square'` | No | Appearance/shape of the chat bubble icon (can be overriden by server settings). |
| `widgetSize` | `'small'` \| `'medium'` \| `'large'` | No | The scale of the chat bubble icon (can be overriden by server settings). |
| `primaryColor` | `string` | No | Hex color code for the widget's primary color (`#000000` is used by default or overridden by backend). |

## Features

- **Floating Chat Bubble:** A non-intrusive chat icon that overlays your application dynamically on both iOS and Android platforms.
- **Customizable Appearance:** Configure primary color, size, and shape of the chat bubble natively via the `config` prop or server-side backend dashboard.
- **Dynamic Configuration:** Fetches widget settings automatically from the back-end (e.g., brand logo, shape, color, welcome messages).
- **Cross-Platform Compatibility:** Works on iOS, Android, and Web backends natively through `react-native-webview` underneath (for internal integrations) and standard React Native views.
