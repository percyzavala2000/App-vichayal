import React from 'react';

import {NavigationContainer} from '@react-navigation/native';

import {RootNavigator} from '@app/navigation/RootNavigator';
import {setupInterceptors} from '@core/api/interceptors'

setupInterceptors();

function App() {
  return (
    <NavigationContainer>
      <RootNavigator />
    </NavigationContainer>
  );
}

export default App;