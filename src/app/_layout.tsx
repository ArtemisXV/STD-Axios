import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#F2F8FF' }, animation: 'slide_from_right' }}>
      <Stack.Screen name='index' />
      <Stack.Screen name='addPhone' />
      <Stack.Screen name='editPhone' />
    </Stack>
  );
}
