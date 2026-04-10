import React from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
} from "react-native";
import { useColors } from "@/hooks/useColors";

interface AuthButtonProps extends TouchableOpacityProps {
  label: string;
  loading?: boolean;
  variant?: "primary" | "secondary";
}

export function AuthButton({
  label,
  loading,
  variant = "primary",
  ...props
}: AuthButtonProps) {
  const colors = useColors();

  const isPrimary = variant === "primary";

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={[
        styles.button,
        {
          backgroundColor: isPrimary ? colors.primary : colors.secondary,
          borderWidth: isPrimary ? 0 : 1.5,
          borderColor: isPrimary ? "transparent" : colors.border,
        },
        props.disabled && styles.disabled,
      ]}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={isPrimary ? colors.primaryForeground : colors.primary} />
      ) : (
        <Text
          style={[
            styles.label,
            { color: isPrimary ? colors.primaryForeground : colors.secondaryForeground },
          ]}
        >
          {label}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 52,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  label: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.2,
  },
  disabled: {
    opacity: 0.6,
  },
});
