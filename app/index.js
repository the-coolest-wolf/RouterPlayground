import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import LinkButton from '../components/LinkButton';
//import {Link} from 'exp-router';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Open up index.js to start working on your app!</Text>
      <LinkButton page= "spyro" title= "skylands!"/>
      <LinkButton page= "watershipdown" title= "englands!"/>
      <LinkButton page= "crabs" title= "crab raves!"/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
