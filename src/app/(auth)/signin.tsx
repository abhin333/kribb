import { useAuth, useSignIn } from "@clerk/expo";
import { Link, useRouter } from "expo-router";
import { useEffect, useState } from "react";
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

export default function SignInScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const { signIn, errors, fetchStatus } = useSignIn();
  const { isSignedIn } = useAuth();
  const router = useRouter();

  const isLoading = fetchStatus === "fetching";

  useEffect(() => {
    if (isSignedIn) {
      router.replace("/(root)/(tabs)");
    }
  }, [isSignedIn, router]);

  if (isSignedIn) {
    return null;
  }

  const handleSignin = async () => {
    if (!signIn || isLoading) return;

    const trimmedEmail = email.trim();
    setEmailError(null);
    setFormError(null);

    if (!trimmedEmail) {
      setEmailError("Please enter your email address.");
      return;
    }

    if (!trimmedEmail.includes("@")) {
      setEmailError("Please enter a valid email address.");
      return;
    }

    if (!password) {
      setFormError("Please enter your password.");
      return;
    }

    const { error } = await signIn.password({
      identifier: trimmedEmail,
      password,
    });

    if (error) {
      const message = error.message || "Unable to sign in. Check your details.";
      const lower = message.toLowerCase();

      if (
        lower.includes("account") ||
        lower.includes("user") ||
        lower.includes("email") ||
        lower.includes("identifier") ||
        lower.includes("find")
      ) {
        setEmailError(message);
      } else {
        setFormError(message);
      }
      return;
    }

    if (signIn.status === "complete") {
      await signIn.finalize({
        navigate: async ({ session }) => {
          if (session?.currentTask) {
            return;
          }
          router.replace("/(root)/(tabs)");
        },
      });
    }
  };

  const clerkIdentifierError = errors?.fields?.identifier?.message || null;
  const clerkPasswordError = errors?.fields?.password?.message || null;
  const clerkGlobalError = errors?.global?.[0]?.message || null;

  const displayedEmailError = emailError || clerkIdentifierError;
  const displayedFormError = !displayedEmailError
    ? formError || clerkPasswordError || clerkGlobalError
    : null;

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

          <Text className="text-center text-2xl font-bold text-gray-900">
            Log in to Your Account
          </Text>

          <View className="mt-4 w-full flex-col gap-3">
            <TextInput
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-base text-gray-900"
              placeholder="Enter the email"
              placeholderTextColor="#9CA3AF"
              autoCapitalize="none"
              autoComplete="email"
              keyboardType="email-address"
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                if (emailError) setEmailError(null);
              }}
            />
            {displayedEmailError && (
              <Text className="pl-1 text-left text-sm text-red-500">
                {displayedEmailError}
              </Text>
            )}

            <TextInput
              className="mt-1 w-full rounded-xl border border-gray-300 px-4 py-3 text-base text-gray-900"
              placeholder="Enter the password"
              placeholderTextColor="#9CA3AF"
              autoCapitalize="none"
              autoComplete="password"
              secureTextEntry
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                if (formError) setFormError(null);
              }}
            />

            {displayedFormError && (
              <Text className="pl-1 text-left text-sm text-red-500">
                {displayedFormError}
              </Text>
            )}

            <Text className="mt-4 text-start text-sm text-gray-600">
              Forgot password !
              <Link href="/forgot">
                <Text className="font-semibold text-sm text-blue-500">
                  Reset
                </Text>
              </Link>
            </Text>
          </View>

          <TouchableOpacity
            className="mt-4 w-full rounded-xl bg-blue-500 p-4"
            disabled={isLoading}
            onPress={handleSignin}
          >
            {isLoading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text className="text-center text-base font-bold text-white">
                Sign in
              </Text>
            )}
          </TouchableOpacity>

          <Text className="mt-4 text-center font-semibold text-gray-600">
            Don&apos;t have an account?{" "}
            <Link href="/signup">
              <Text className="font-semibold text-blue-500">Sign up</Text>
            </Link>
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
