import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors } from "../theme/colors";
import { spacing } from "../theme/spacing";
import { calculatorRows } from "../utils/calculatorLayout";

type CalculatorKeyboardProps = {
  onPressKey: (value: string) => void;
};

const accentKeys = ["=", "+", "-", "x", "/"];

export const CalculatorKeyboard = ({
  onPressKey,
}: CalculatorKeyboardProps) => {
  return (
    <View style={styles.keyboard}>
      {calculatorRows.map((row, index) => (
        <View
          key={`${row.join("-")}-${index}`}
          style={[styles.row, row.length === 1 ? styles.singleKeyRow : null]}
        >
          {row.map((value) => {
            const isAccent = accentKeys.includes(value);
            const isDanger = value === "C";

            return (
              <Pressable
                key={value}
                accessibilityRole="button"
                onPress={() => onPressKey(value)}
                style={({ pressed }) => [
                  styles.key,
                  isAccent ? styles.keyAccent : null,
                  isDanger ? styles.keyDanger : null,
                  row.length === 1 ? styles.keyWide : null,
                  pressed ? styles.keyPressed : null,
                ]}
              >
                <Text
                  style={[
                    styles.keyText,
                    isAccent || isDanger ? styles.keyTextLight : null,
                  ]}
                >
                  {value}
                </Text>
              </Pressable>
            );
          })}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  keyboard: {
    flex: 1,
    gap: spacing.md,
    marginTop: spacing.lg,
  },
  row: {
    flexDirection: "row",
    gap: spacing.md,
  },
  singleKeyRow: {
    marginTop: "auto",
  },
  key: {
    alignItems: "center",
    backgroundColor: colors.calculatorKey,
    borderRadius: 22,
    flex: 1,
    justifyContent: "center",
    minHeight: 72,
  },
  keyWide: {
    flex: 1,
  },
  keyAccent: {
    backgroundColor: colors.planHighlight,
  },
  keyDanger: {
    backgroundColor: colors.danger,
  },
  keyPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.98 }],
  },
  keyText: {
    color: colors.text,
    fontSize: 28,
    fontWeight: "700",
  },
  keyTextLight: {
    color: "#fff",
  },
});
