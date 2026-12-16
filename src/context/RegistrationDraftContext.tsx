
import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
} from 'react';

type RegistrationDraftContextType = {
  password: string | null;
  setPassword: (password: string) => void;
  clearPassword: () => void;
};

const RegistrationDraftContext =
  createContext<RegistrationDraftContextType | undefined>(
    undefined,
  );

export function RegistrationDraftProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [password, setPasswordState] =
    useState<string | null>(null);

  const setPassword = (value: string) => {
    setPasswordState(value);
  };

  const clearPassword = () => {
    setPasswordState(null);
  };

  return (
    <RegistrationDraftContext.Provider
      value={{
        password,
        setPassword,
        clearPassword,
      }}
    >
      {children}
    </RegistrationDraftContext.Provider>
  );
}

export function useRegistrationDraft() {
  const context = useContext(RegistrationDraftContext);

  if (!context) {
    throw new Error(
      'useRegistrationDraft must be used inside RegistrationDraftProvider',
    );
  }

  return context;
}
