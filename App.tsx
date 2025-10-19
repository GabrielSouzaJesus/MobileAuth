import React, { useEffect } from 'react';
import { StyleSheet, SafeAreaView } from 'react-native';
import Routes from './src/routes';
import { resetAndInitializeData } from './src/services/initData';

export default function App() {
  useEffect(() => {
    resetAndInitializeData();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Routes />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
