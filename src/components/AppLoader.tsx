import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

import { colors } from "../theme/colors";

type AppLoaderProps = {
  message?: string;
};

export const AppLoader = ({
  message = "Готовим ваш калькулятор...",
}: AppLoaderProps) => {
  return (
    <View style={styles.container}>
      <ActivityIndicator color={colors.planHighlight} size="large" />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    backgroundColor: colors.background,
    flex: 1,
    justifyContent: "center",
  },
  text: {
    color: colors.textMuted,
    fontSize: 15,
    marginTop: 12,
  },
});
