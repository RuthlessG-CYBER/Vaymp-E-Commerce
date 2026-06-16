import { Stack } from "expo-router";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from "../src/redux/store";
import { AppLoadingSkeleton } from "../src/components/skeletons";
import "../global.css";

export default function RootLayout() {
  return (
    <Provider store={store}>
      <PersistGate loading={<AppLoadingSkeleton />} persistor={persistor}>
        <Stack screenOptions={{ headerShown: false }} />
      </PersistGate>
    </Provider>
  );
}
