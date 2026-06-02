export const screenNames = {
  onboarding: "Onboarding",
  paywall: "Paywall",
  home: "Home",
} as const;

export type RootStackParamList = {
  [screenNames.onboarding]: undefined;
  [screenNames.paywall]: undefined;
  [screenNames.home]: undefined;
};
