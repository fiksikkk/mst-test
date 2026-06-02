import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  BackHandler,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { SafeAreaView } from "react-native-safe-area-context";

import { PlanCard } from "../components/PlanCard";
import { PrimaryButton } from "../components/PrimaryButton";
import { setHasActiveSubscription } from "../storage/appStorage";
import { colors } from "../theme/colors";
import { spacing } from "../theme/spacing";
import { RootStackParamList, screenNames } from "../types/navigation";

type Props = NativeStackScreenProps<
  RootStackParamList,
  typeof screenNames.paywall
>;
type PlanId = "monthly" | "yearly";

export const PaywallScreen = ({ navigation }: Props) => {
  const [selectedPlan, setSelectedPlan] = useState<PlanId>("yearly");
  const [isLoading, setIsLoading] = useState(false);

  const handleBack = useCallback(() => {
    if (isLoading) {
      return true;
    }

    if (navigation.canGoBack()) {
      navigation.goBack();
      return true;
    }

    navigation.reset({
      index: 0,
      routes: [{ name: screenNames.onboarding }],
    });
    return true;
  }, [isLoading, navigation]);

  useFocusEffect(
    useCallback(() => {
      const subscription = BackHandler.addEventListener(
        "hardwareBackPress",
        handleBack,
      );

      return () => {
        subscription.remove();
      };
    }, [handleBack]),
  );

  const handlePurchase = async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 900));
    await setHasActiveSubscription(true);
    navigation.reset({
      index: 0,
      routes: [{ name: screenNames.home }],
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Animated.View
          entering={FadeInDown.duration(500)}
          style={styles.header}
        >
          <Pressable
            accessibilityRole="button"
            disabled={isLoading}
            onPress={handleBack}
            style={({ pressed }) => [
              styles.backButton,
              pressed && !isLoading ? styles.backButtonPressed : null,
              isLoading ? styles.backButtonDisabled : null,
            ]}
          >
            <Text style={styles.backButtonText}>Назад</Text>
          </Pressable>
          <Text style={styles.title}>Откройте Pro Calculator</Text>
        </Animated.View>

        <Animated.View
          entering={FadeInUp.duration(650)}
          style={styles.benefits}
        >
          <Text style={styles.benefit}>• Полный доступ к калькулятору</Text>
          <Text style={styles.benefit}>• Ничего лишнего на экране</Text>
          <Text style={styles.benefit}>• Мгновенный вход после покупки</Text>
        </Animated.View>

        <View style={styles.cards}>
          <PlanCard
            title="Месяц"
            subtitle="Для быстрого старта"
            price="$4.99"
            selected={selectedPlan === "monthly"}
            onPress={() => setSelectedPlan("monthly")}
          />
          <PlanCard
            title="Год"
            subtitle="$3.99 в месяц при оплате за год"
            price="$47.99"
            selected={selectedPlan === "yearly"}
            badge="Выгодно"
            onPress={() => setSelectedPlan("yearly")}
          />
        </View>

        <View style={styles.footer}>
          <PrimaryButton
            label={isLoading ? "Обрабатываем..." : "Продолжить"}
            onPress={handlePurchase}
            disabled={isLoading}
          />
          {isLoading ? (
            <View style={styles.loadingRow}>
              <ActivityIndicator color={colors.planHighlight} />
              <Text style={styles.loadingText}>
                Эмулируем успешную покупку{" "}
                {selectedPlan === "yearly" ? "годового" : "месячного"} плана
              </Text>
            </View>
          ) : null}
        </View>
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
    gap: spacing.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
  header: {
    gap: spacing.md,
  },
  backButton: {
    alignSelf: "flex-start",
    backgroundColor: colors.surfaceStrong,
    borderColor: colors.border,
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  backButtonPressed: {
    opacity: 0.85,
  },
  backButtonDisabled: {
    opacity: 0.65,
  },
  backButtonText: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "700",
  },
  title: {
    color: colors.text,
    fontSize: 32,
    fontWeight: "800",
    lineHeight: 38,
  },
  benefits: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    gap: spacing.sm,
    padding: spacing.lg,
  },
  benefit: {
    color: colors.text,
    fontSize: 15,
    lineHeight: 22,
  },
  cards: {
    gap: spacing.md,
  },
  footer: {
    gap: spacing.md,
    marginTop: "auto",
  },
  loadingRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.sm,
    justifyContent: "center",
  },
  loadingText: {
    color: colors.textMuted,
    fontSize: 14,
  },
});
