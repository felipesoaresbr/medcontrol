// app/_layout.jsx
import { Stack } from 'expo-router';
import SocketHandler from '../hooks/SocketHandler';
import { BluetoothProvider } from '../contexts/BluetoothContext';

export default function RootLayout() {
  return (
    <BluetoothProvider>
      <SocketHandler /> {/* 🔹 Agora funcionando! */}
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name='profile' />
      </Stack>
    </BluetoothProvider>
  );
}