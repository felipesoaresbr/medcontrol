import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      {/* Apenas as telas logadas */}
      <Stack.Screen name="index" />
      <Stack.Screen name='profile'/>
    </Stack>
  );
}
