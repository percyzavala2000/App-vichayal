import {useEffect} from 'react';

import {MainTabs} from './MainTabs';
import {AuthStack} from './AuthStack';

import {useAuthStore} from '@store/authStore';

import {SplashScreen} from '@features/splash/screens/SplashScreen';

export function RootNavigator() {
  const isAuthenticated = useAuthStore(
    state => state.isAuthenticated,
  );

  const isLoading = useAuthStore(
    state => state.isLoading,
  );

  const restoreSession = useAuthStore(
    state => state.restoreSession,
  );

  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  if (isLoading) {
    return <SplashScreen />;
  }

  return isAuthenticated
    ? <MainTabs />
    : <AuthStack />;
}