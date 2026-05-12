import { ExpoConfig, ConfigContext } from "expo/config";

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: "ODONTAVAL",
  slug: "odontaval",
  version: "1.0.0",
  orientation: "portrait",
  icon: "./assets/icon.png",
  userInterfaceStyle: "light",
  splash: {
    backgroundColor: "#7C3AED",
  },
  ios: {
    supportsTablet: false,
    bundleIdentifier: "com.odontaval.app",
  },
  android: {
    adaptiveIcon: {
      backgroundColor: "#7C3AED",
    },
    package: "com.odontaval.app",
  },
  plugins: [
    "expo-router",
    "expo-secure-store",
    [
      "expo-build-properties",
      {
        android: {
          compileSdkVersion: 35,
          targetSdkVersion: 35,
        },
      },
    ],
  ],
  scheme: "odontaval",
  experiments: {
    typedRoutes: true,
  },
});
