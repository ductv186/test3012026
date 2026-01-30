"use client";

// React Imports
import { type ReactNode } from "react";

// Third-party Imports
import { Provider } from "react-redux";

import { PersistGate } from "redux-persist/integration/react";

import { persister, store } from ".";

const ReduxProvider = ({ children }: { children: ReactNode }) => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persister}>
        {children}
      </PersistGate>
    </Provider>
  );
};

export default ReduxProvider;
