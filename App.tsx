import { Dimensions, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { widthScale } from './src/utils/scales.utility';
import HomeScreen from './src/screens/HomeScreen';
import Toast from 'react-native-toast-message';
const App = () => {
  return (
    <View style={styles.container}>
      <HomeScreen />
      <Toast ref={ref => Toast.setRef(ref)} />
    </View>
  );
};

export default App;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff', padding: widthScale(10) },
});
