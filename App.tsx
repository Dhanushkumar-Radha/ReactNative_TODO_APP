import { NewAppScreen } from '@react-native/new-app-screen';
import React from 'react';
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
function App() : React.JSX.Element {
  return (
    <View style={styles.containers}>
      <View style={styles.innercontainers}>
        <View style={styles.GreenBox} />
        <View style={styles.Red} />
        <View style={styles.Yellow} />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  containers: {
    marginBottom: 20,
    padding: 20,
    backgroundColor: 'grey',
  },
  innercontainers: {
    flexDirection: 'row',
    justifyContent: 'space-between',
     backgroundColor: 'white',
     padding: 10,
  },
  GreenBox:{
    width: 50,
    height: 50,
    backgroundColor: 'green',
  },
  Red:{
    width: 50,
    height: 50,
    backgroundColor: 'red',
  },
  Yellow:{
    width: 50,
    height: 50,
    backgroundColor: 'yellow',
  }

});

export default App;
