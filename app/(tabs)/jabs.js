import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Text, View, Alert } from 'react-native';
import {Link} from 'expo-router'
import LinkButton from '../../components/LinkButton';

export default function App() {
  return (
    <View style={styles.container}>
      <Pressable onPress={() => {
        Alert.alert("Virus Detected!", "Click 'Help' To Remove The Virus.    Note: The removal will cost you 20 dollars", [
          {text:"Cancel", onPress: () => {
            //Text: "Clean"
          }},
          {text: "Help", onPress: () => {
            Alert.alert("The Payment Was Made","Have A Great Day!")
          }}
        ]);
      }}>
        <Text> Click This </Text>
      </Pressable>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7b337ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  lincolnLogs: {

  }
});