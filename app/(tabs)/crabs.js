import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import {Link} from 'expo-router'
import LinkButton from '../../components/LinkButton';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>HI!</Text>
      <StatusBar style="auto" />
      <Link href="/"> Go to the land of computers</Link>
      <Link href="spyro"> Go to the skylands</Link>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#5900ffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  lincolnLogs: {

  }
});