import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useEffect, useState } from "react";

import { AppLoader } from "../components/AppLoader";
import {
  getHasActiveSubscription,
  getHasCompletedOnboarding,
} from "../storage/appStorage";
import { HomeScreen } from "../screens/HomeScreen";
import { OnboardingScreen } from "../screens/OnboardingScreen";
import { PaywallScreen } from "../screens/PaywallScreen";
import { colors } from "../theme/colors";
import { RootStackParamList, screenNames } from "../types/navigation";

const Stack = createNativeStackNavigator<RootStackParamList>();

type InitialRoute = keyof RootStackParamList;

export const AppNavigator = () => {
  const [initialRoute, setInitialRoute] = useState<InitialRoute | null>(null);

  useEffect(() => {
    const bootstrap = async () => {
      const [hasCompletedOnboarding, hasActiveSubscription] = await Promise.all([
        getHasCompletedOnboarding(),
        getHasActiveSubscription(),
      ]);

      if (hasActiveSubscription) {
        setInitialRoute(screenNames.home);
        return;
      }

      if (hasCompletedOnboarding) {
        setInitialRoute(screenNames.paywall);
        return;
      }

      setInitialRoute(screenNames.onboarding);
    };

    bootstrap();
  }, []);

  if (!initialRoute) {
    return <AppLoader />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={initialRoute}
        screenOptions={{
          contentStyle: { backgroundColor: colors.background },
          headerShown: false,
        }}
      >
        <Stack.Screen name={screenNames.onboarding} component={OnboardingScreen} />
        <Stack.Screen name={screenNames.paywall} component={PaywallScreen} />
        <Stack.Screen name={screenNames.home} component={HomeScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
