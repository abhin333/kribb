import { useAuth, useSignIn } from "@clerk/expo";
import { Link, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ForgotPasswordScreen() {
  const [step, setStep] = useState<"email" | "reset">("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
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

  const handleSendCode = async () => {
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

    const { error } = await signIn.create({
      identifier: trimmedEmail,
    });

    if (error) {
      setEmailError(error.message || "Could not start password reset.");
      return;
    }

    const { error: sendError } = await signIn.resetPasswordEmailCode.sendCode();

    if (sendError) {
      setEmailError(sendError.message || "Could not send reset code.");
      return;
    }

    setStep("reset");
  };

  const handleResetPassword = async () => {
    if (!signIn || isLoading) return;

    setFormError(null);

    if (!code.trim()) {
      setFormError("Please enter the verification code sent to your email.");
      return;
    }

    if (!newPassword || newPassword.length < 8) {
      setFormError("New password must be at least 8 characters.");
      return;
    }

    const { error: codeError } = await signIn.resetPasswordEmailCode.verifyCode(
      {
        code: code.trim(),
      },
    );

    if (codeError) {
      setFormError(codeError.message || "Invalid verification code.");
      return;
    }

    const { error: passwordError } =
      await signIn.resetPasswordEmailCode.submitPassword({
        password: newPassword,
        signOutOfOtherSessions: true,
      });

    if (passwordError) {
      setFormError(passwordError.message || "Unable to reset password.");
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
    } else {
      Alert.alert(
        "Password Updated",
        "Please sign in with your new password.",
        [{ text: "OK", onPress: () => router.replace("/signin") }],
      );
    }
  };

  const clerkIdentifierError = errors?.fields?.identifier?.message || null;
  const clerkCodeError = errors?.fields?.code?.message || null;
  const clerkPasswordError = errors?.fields?.password?.message || null;
  const clerkGlobalError = errors?.global?.[0]?.message || null;

  const displayedEmailError = emailError || clerkIdentifierError;
  const displayedFormError =
    formError || clerkCodeError || clerkPasswordError || clerkGlobalError;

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
            {step === "email" ? "Forgot Password" : "Reset Your Password"}
          </Text>

          <Text className="mt-2 text-center text-sm text-gray-500 px-2">
            {step === "email"
              ? "Enter your email address and we will send you a reset code."
              : `Enter the code sent to ${email.trim()} and choose a new password.`}
          </Text>

          <View className="mt-6 w-full flex-col gap-3">
            {step === "email" ? (
              <>
                <TextInput
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-base text-gray-900"
                  placeholder="Enter your email"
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

                <TouchableOpacity
                  className="mt-2 w-full rounded-xl bg-blue-500 p-4"
                  disabled={isLoading}
                  onPress={handleSendCode}
                >
                  {isLoading ? (
                    <ActivityIndicator color="white" />
                  ) : (
                    <Text className="text-center text-base font-bold text-white">
                      Send Reset Code
                    </Text>
                  )}
                </TouchableOpacity>
              </>
            ) : (
              <>
                <TextInput
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-base text-gray-900"
                  placeholder="Enter verification code"
                  placeholderTextColor="#9CA3AF"
                  autoCapitalize="none"
                  keyboardType="number-pad"
                  value={code}
                  onChangeText={(text) => {
                    setCode(text);
                    if (formError) setFormError(null);
                  }}
                />

                <TextInput
                  className="mt-1 w-full rounded-xl border border-gray-300 px-4 py-3 text-base text-gray-900"
                  placeholder="Enter new password"
                  placeholderTextColor="#9CA3AF"
                  autoCapitalize="none"
                  autoComplete="new-password"
                  secureTextEntry
                  value={newPassword}
                  onChangeText={(text) => {
                    setNewPassword(text);
                    if (formError) setFormError(null);
                  }}
                />

                {displayedFormError && (
                  <Text className="pl-1 text-left text-sm text-red-500">
                    {displayedFormError}
                  </Text>
                )}

                <TouchableOpacity
                  className="mt-2 w-full rounded-xl bg-blue-500 p-4"
                  disabled={isLoading}
                  onPress={handleResetPassword}
                >
                  {isLoading ? (
                    <ActivityIndicator color="white" />
                  ) : (
                    <Text className="text-center text-base font-bold text-white">
                      Reset Password
                    </Text>
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  className="mt-1 py-2"
                  disabled={isLoading}
                  onPress={() => {
                    setStep("email");
                    setCode("");
                    setNewPassword("");
                    setFormError(null);
                  }}
                >
                  <Text className="text-center text-sm font-semibold text-blue-500">
                    Change email address
                  </Text>
                </TouchableOpacity>
              </>
            )}
          </View>

          <Text className="mt-6 text-center font-semibold text-gray-600">
            Remember your password?{" "}
            <Link href="/signin">
              <Text className="font-semibold text-blue-500">Sign in</Text>
            </Link>
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
