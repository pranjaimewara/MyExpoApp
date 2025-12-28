import { Redirect } from 'expo-router';

export default function Index() {
  const isLoggedIn = false;

  if (isLoggedIn) {
    return <Redirect href="/(drawer)/(tabs)/Home" />
  } else {
    return <Redirect href="/(auth)/Login"/>
  }
  
}

