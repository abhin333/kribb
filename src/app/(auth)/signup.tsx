import { useAuth, useSignUp } from "@clerk/expo";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SignUpScreen() {
  const { signUp, errors, fetchStatus } = useSignUp();
  const { isSignedIn } = useAuth();
  const router = useRouter();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [pendingVerification, setPendingVerification] = useState(false);

  const isLoading = fetchStatus === "fetching";

  if (signUp?.status === "complete" || isSignedIn) {
    return null;
  }

  const onSignupPress = async () => {
    if (!signUp) return;

    const { error } = await signUp.password({
      emailAddress: email.trim(),
      password,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
    });

    if (error) {
      alert(error.message);
      return;
    }

    const { error: sendError } = await signUp.verifications.sendEmailCode();
    if (sendError) {
      alert(sendError.message);
      return;
    }
    setPendingVerification(true);
  };

  const onVerifyPress = async () => {
    if (!signUp) return;

    const { error } = await signUp.verifications.verifyEmailCode({
      code: code.trim(),
    });

    if (error) {
      alert(error.message);
      return;
    }

    if (signUp.status === "complete") {
      await signUp.finalize({
        navigate: async ({ session }) => {
          if (session?.currentTask) {
            return;
          }
          router.replace("/(root)/(tabs)");
        },
      });
    }
  };

  if (pendingVerification) {
    return (
      <SafeAreaView className="flex-1 bg-white">
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          className="bg-white"
          keyboardShouldPersistTaps="handled"
        >
          <View className="flex-1 items-center justify-center px-6 py-12">
            <Image
              source={require("../../../assets/images/kribb.png")}
              className="mb-8 h-16 w-32"
              resizeMode="contain"
            />
            <Text className="text-xl font-bold text-gray-900">
              Verify your account
            </Text>
            <Text className="mt-1 text-center text-sm text-gray-500">
              We sent a verification code to {email}
            </Text>

            <TextInput
              className="mt-6 w-full rounded-xl border border-gray-300 px-4 py-3 text-base text-gray-900"
              placeholder="Enter the verification code"
              placeholderTextColor="#9CA3AF"
              keyboardType="number-pad"
              value={code}
              onChangeText={setCode}
            />

            <TouchableOpacity
              onPress={onVerifyPress}
              disabled={isLoading}
              className="mt-6 w-full rounded-xl bg-blue-600 py-4"
            >
              {isLoading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text className="text-center text-base font-bold text-white">
                  Verify Email
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        className="bg-white"
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-1 items-center justify-center px-6 py-12">
          <Image
            source={require("../../../assets/images/kribb.png")}
            className="mb-8 h-16 w-32"
            resizeMode="contain"
          />
          <Text className="text-2xl font-bold text-gray-900">
            Create an Account
          </Text>
          <Text className="mt-1 text-center text-sm text-gray-500">
            Join hundreds of users simplifying their financial lives.
          </Text>

          <View className="mt-4 flex-row gap-3">
            <TextInput
              className="flex-1 rounded-xl border border-gray-300 px-4 py-3 text-base text-gray-900"
              placeholder="First name"
              placeholderTextColor="#9CA3AF"
              autoCapitalize="words"
              value={firstName}
              onChangeText={setFirstName}
            />
            <TextInput
              className="flex-1 rounded-xl border border-gray-300 px-4 py-3 text-base text-gray-900"
              placeholder="Last name"
              placeholderTextColor="#9CA3AF"
              autoCapitalize="words"
              value={lastName}
              onChangeText={setLastName}
            />
          </View>

          <TextInput
            className="mt-3 w-full rounded-xl border border-gray-300 px-4 py-3 text-base text-gray-900"
            placeholder="Enter the email"
            placeholderTextColor="#9CA3AF"
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
          {errors?.fields?.emailAddress && (
            <Text className="mt-1 mb-2 self-start text-left text-sm text-red-400">
              {errors.fields.emailAddress.message}
            </Text>
          )}

          <TextInput
            className="mt-3 w-full rounded-xl border border-gray-300 px-4 py-3 text-base text-gray-900"
            placeholder="Enter the password"
            placeholderTextColor="#9CA3AF"
            value={password}
            secureTextEntry
            onChangeText={setPassword}
          />
          {errors?.fields?.password && (
            <Text className="mt-1 mb-2 self-start text-left text-sm text-red-400">
              {errors.fields.password.message}
            </Text>
          )}

          <TouchableOpacity
            onPress={onSignupPress}
            disabled={isLoading}
            className="mt-6 w-full rounded-xl bg-blue-600 py-4"
          >
            {isLoading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text className="text-center text-base font-bold text-white">
                Sign-up
              </Text>
            )}
          </TouchableOpacity>

          <Text className="mt-4  text-gray-600 font-semibold">
            Already have an account?{" "}
            <Link href="/signin">
              <Text className="font-semibold text-blue-600">Sign in</Text>
            </Link>
          </Text>

          <View nativeID="clerk-captcha" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
