import { Redirect } from 'expo-router';

export default function Index() {
  // For now, always start at onboarding
  return <Redirect href="/onboarding/welcome" />;
}
