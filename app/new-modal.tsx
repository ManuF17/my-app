import { Stack } from "expo-router";
import { Text, View } from "react-native";

export default function NewModal() {
  return (
    <>
      <Stack.Screen
        options={{
          title: "New Modal",
          presentation: "pageSheet",
        }}
      />
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>New Modal</Text>
      </View>
    </>
  );
}
