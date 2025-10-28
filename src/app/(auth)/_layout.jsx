import { View } from "react-native";
import { Stack } from "expo-router";
import "../../styles/global.css";

const AuthLayout = () => {
  return (
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="login" />
      </Stack>
  );
};

export default AuthLayout;
