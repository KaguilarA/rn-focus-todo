import { lazy } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { LazySection } from './src/components/LazySection.tsx';
import { styles } from './src/styles/common.styles.ts';

const Feature = lazy(() => import('./src/screens/tasks/TasksScreen'));

/**
 * Compose native providers and the deferred tasks screen.
 */
export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safe}>
        <StatusBar style="dark" />
        <LazySection>
          <Feature />
        </LazySection>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
