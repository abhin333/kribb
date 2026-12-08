import { useState } from "react";
import { Image, ScrollView, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AuthLayout() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <>
      <SafeAreaView>
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          className="bg-white"
          keyboardShouldPersistTaps="handled"
        >
          <View className="flex-tify-center items-center px-6 py-12 mt-[18rem] ">
            <Image
              source={require("../../../assets/images/kribb.png")}
              className="w-32 h-16 mb-8 "
              resizeMode="contain"
            />
          </View>
          <Text className="text-500 text--400 font-bold text-center">
            Signin
          </Text>
          <View className="flex-column gap-3 mt-3 mx-6py-3 p-5">
            <TextInput
              className="flex-1  border border-gray-300 rounded-xl px-6 py-3 "
              placeholder="enter the email"
              placeholderTextColor="#9CA3AF"
              autoCapitalize="words"
              value={""}
              onChangeText={""}
            />
            <TextInput
              className="flex-1  border border-gray-300 rounded-xl px-6 py-3 "
              placeholder="enter the password"
              placeholderTextColor="#9CA3AF"
              autoCapitalize="words"
              secureTextEntry
              onChangeText={""}
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
}
