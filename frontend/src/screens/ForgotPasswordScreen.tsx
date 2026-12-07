import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

import { resetPassword } from "../services/authApi";

interface ForgotPasswordScreenProps {
  onNavigate: (screen: string) => void;
}

export default function ForgotPasswordScreen({
  onNavigate,
}: ForgotPasswordScreenProps) {
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleResetPassword() {
    setError("");
    setSuccess("");

    if (!email || !newPassword || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      setError("Please enter a valid email address.");
      return;
    }

    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      await resetPassword(
        email.trim(),
        newPassword
      );

      setSuccess(
        "Password updated successfully. You can now sign in."
      );

      setNewPassword("");
      setConfirmPassword("");

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to reset password."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>POPMAP</Text>

      <Text style={styles.title}>
        Reset your password
      </Text>

      <Text style={styles.subtitle}>
        Enter the email connected to your account and choose a new password.
      </Text>

      <Text style={styles.label}>
        Email
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your email"
        placeholderTextColor="#999"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <Text style={styles.label}>
        New Password
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Enter a new password"
        placeholderTextColor="#999"
        value={newPassword}
        onChangeText={setNewPassword}
        secureTextEntry
      />

      <Text style={styles.label}>
        Confirm Password
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Confirm your new password"
        placeholderTextColor="#999"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
      />

      {error !== "" && (
        <Text style={styles.errorText}>
          {error}
        </Text>
      )}

      {success !== "" && (
        <Text style={styles.successText}>
          {success}
        </Text>
      )}

      <TouchableOpacity
        style={[
          styles.button,
          loading && styles.buttonDisabled,
        ]}
        onPress={handleResetPassword}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>
            Reset Password
          </Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => onNavigate("login")}
      >
        <Text style={styles.backText}>
          Back to Sign In
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fbf8f3",
    paddingHorizontal: 24,
    justifyContent: "center",
  },

  logo: {
    fontSize: 13,
    fontWeight: "800",
    color: "#ff6b21",
    letterSpacing: 2,
    marginBottom: 18,
  },

  title: {
    fontSize: 30,
    fontWeight: "800",
    color: "#171717",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 15,
    color: "#666",
    lineHeight: 21,
    marginBottom: 28,
  },

  label: {
    fontSize: 13,
    fontWeight: "700",
    color: "#333",
    marginBottom: 7,
  },

  input: {
    height: 50,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e5e0da",
    borderRadius: 14,
    paddingHorizontal: 14,
    fontSize: 15,
    color: "#222",
    marginBottom: 16,
  },

  errorText: {
    color: "#c62828",
    fontSize: 13,
    marginBottom: 12,
  },

  successText: {
    color: "#2e7d32",
    fontSize: 13,
    marginBottom: 12,
  },

  button: {
    height: 50,
    backgroundColor: "#151515",
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 4,
  },

  buttonDisabled: {
    opacity: 0.6,
  },

  buttonText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "700",
  },

  backText: {
    textAlign: "center",
    color: "#ff6b21",
    marginTop: 20,
    fontSize: 14,
    fontWeight: "600",
  },
});