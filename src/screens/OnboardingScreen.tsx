import { StyleSheet, Text, View } from "react-native";
import Animated, { FadeIn, FadeInDown, FadeInUp } from "react-native-reanimated";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { SafeAreaView } from "react-native-safe-area-context";

import { PrimaryButton } from "../components/PrimaryButton";
import { setHasCompletedOnboarding } from "../storage/appStorage";
import { colors } from "../theme/colors";
import { spacing } from "../theme/spacing";
import { RootStackParamList, screenNames } from "../types/navigation";

type Props = NativeStackScreenProps<
  RootStackParamList,
  typeof screenNames.onboarding
>;

export const OnboardingScreen = ({ navigation }: Props) => {
  const handleContinue = async () => {
    await setHasCompletedOnboarding(true);
    navigation.replace(screenNames.paywall);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Animated.View entering={FadeIn.duration(500)} style={styles.hero}>
          <View style={styles.heroBlockLarge} />
          <View style={styles.heroRow}>
            <View style={styles.heroBlockSmall} />
            <View style={styles.heroBlockAccent} />
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(650)} style={styles.content}>
          <Text style={styles.eyebrow}>Pro access</Text>
          <Text style={styles.title}>Считайте быстро и без рекламы</Text>
          <Text style={styles.description}>
            Получите доступ к платному калькулятору с чистым интерфейсом и
            мгновенным запуском после покупки.
          </Text>
          <View style={styles.bullets}>
            <Text style={styles.bullet}>• Быстрый доступ к вычислениям</Text>
            <Text style={styles.bullet}>• Никаких баннеров и лишних экранов</Text>
            <Text style={styles.bullet}>• Аккуратные анимации и простой flow</Text>
          </View>
        </Animated.View>

        <Animated.View entering={FadeInUp.duration(700)} style={styles.footer}>
          <PrimaryButton label="Продолжить" onPress={handleContinue} />
        </Animated.View>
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
    justifyContent: "space-between",
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
  hero: {
    backgroundColor: colors.surface,
    borderRadius: 32,
    gap: spacing.md,
    marginTop: spacing.md,
    padding: spacing.lg,
  },
  heroBlockLarge: {
    backgroundColor: colors.accentSoft,
    borderRadius: 24,
    height: 180,
  },
  heroRow: {
    flexDirection: "row",
    gap: spacing.md,
  },
  heroBlockSmall: {
    backgroundColor: colors.calculatorKey,
    borderRadius: 20,
    flex: 1,
    height: 88,
  },
  heroBlockAccent: {
    backgroundColor: colors.accent,
    borderRadius: 20,
    flex: 1,
    height: 88,
  },
  content: {
    gap: spacing.md,
  },
  eyebrow: {
    color: colors.planHighlight,
    fontSize: 14,
    fontWeight: "800",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  title: {
    color: colors.text,
    fontSize: 34,
    fontWeight: "800",
    lineHeight: 40,
  },
  description: {
    color: colors.textMuted,
    fontSize: 17,
    lineHeight: 25,
  },
  bullets: {
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  bullet: {
    color: colors.text,
    fontSize: 15,
    lineHeight: 22,
  },
  footer: {
    marginTop: spacing.lg,
  },
});
