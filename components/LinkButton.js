import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {Link} from 'expo-router'

export default function LinkButton({page}) {
  return (
    <View style={styles.container}>
      
      <Link href={page}> change page</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height:50,
    width: 200,
    // flex: 1,
    //backgroundColor: '#3800a1ff',
    // alignItems: 'center',
    // justifyContent: 'center',
    borderWidth: 2,
    borderRadios: 2,
  },
  lincolnLogs: {

  }
});