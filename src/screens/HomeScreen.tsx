import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { SafeAreaView } from "react-native-safe-area-context";

import { CalculatorKeyboard } from "../components/CalculatorKeyboard";
import { clearAppState } from "../storage/appStorage";
import { RootStackParamList, screenNames } from "../types/navigation";
import { buildNextExpression } from "../utils/calculator";
import { colors } from "../theme/colors";
import { spacing } from "../theme/spacing";

type Props = NativeStackScreenProps<RootStackParamList, typeof screenNames.home>;

export const HomeScreen = ({ navigation }: Props) => {
  const [expression, setExpression] = useState("0");
  const [error, setError] = useState<string | null>(null);
  const [isResetting, setIsResetting] = useState(false);

  const handlePress = (value: string) => {
    try {
      const nextValue = buildNextExpression(expression, value);
      setExpression(nextValue);
      setError(null);
    } catch (pressError) {
      setError(
        pressError instanceof Error ? pressError.message : "Calculation error",
      );
      setExpression("0");
    }
  };

  const handleLogout = async () => {
    setIsResetting(true);
    await clearAppState();
    navigation.reset({
      index: 0,
      routes: [{ name: screenNames.onboarding }],
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.headerTopRow}>
          <View style={styles.header}>
            <Text style={styles.eyebrow}>Premium unlocked</Text>
            <Text style={styles.title}>Pro Calculator</Text>
          </View>
          <Pressable
            accessibilityRole="button"
            disabled={isResetting}
            onPress={handleLogout}
            style={({ pressed }) => [
              styles.logoutButton,
              pressed && !isResetting ? styles.logoutButtonPressed : null,
              isResetting ? styles.logoutButtonDisabled : null,
            ]}
          >
            <Text style={styles.logoutButtonText}>
              {isResetting ? "..." : "Выйти"}
            </Text>
          </Pressable>
        </View>

        <View style={styles.displayCard}>
          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            style={styles.displayText}
          >
            {expression}
          </Text>
          <Text style={styles.helperText}>
            {error ?? "Поддерживаются +, -, x, /, десятичные числа"}
          </Text>
        </View>

        <CalculatorKeyboard onPressKey={handlePress} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: colors.background,
    flex: 1,
  },
  container: {
    backgroundColor: colors.background,
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  headerTopRow: {
    alignItems: "flex-start",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  header: {
    flex: 1,
    gap: spacing.xs,
  },
  eyebrow: {
    color: colors.success,
    fontSize: 13,
    fontWeight: "800",
    letterSpacing: 0.9,
    textTransform: "uppercase",
  },
  title: {
    color: colors.text,
    fontSize: 32,
    fontWeight: "800",
  },
  logoutButton: {
    backgroundColor: colors.surfaceStrong,
    borderColor: colors.border,
    borderRadius: 16,
    borderWidth: 1,
    marginLeft: spacing.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  logoutButtonPressed: {
    opacity: 0.85,
  },
  logoutButtonDisabled: {
    opacity: 0.65,
  },
  logoutButtonText: {
    color: colors.danger,
    fontSize: 14,
    fontWeight: "700",
  },
  displayCard: {
    backgroundColor: colors.surfaceStrong,
    borderRadius: 28,
    marginTop: spacing.xl,
    padding: spacing.lg,
  },
  displayText: {
    color: colors.text,
    fontSize: 42,
    fontWeight: "800",
    minHeight: 56,
    textAlign: "right",
  },
  helperText: {
    color: colors.textMuted,
    fontSize: 13,
    marginTop: spacing.sm,
    textAlign: "right",
  },
});
