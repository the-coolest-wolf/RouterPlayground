import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Text, View, Alert, Linking } from 'react-native';
import {Link} from 'expo-router'
import LinkButton from '../../components/LinkButton';
import React, {useCallback} from 'react';
import myColors from '../Constants/Colorsheet';




const supportedURL = 'https://www.paypal.com/us/home'

const OpenURLButton = ({url, children}) => {
  const handlePress = useCallback(async () => {
    const supported = await Linking.canOpenURL(url);

    if (supported) {
      await Linking.openURL(url);
    } else {
      Alert.alert(`Don't know how to open this URL: ${url}`);
    }
  }, [url]);

  return <Button title={children} onPress={handlePress} />;
};

let q=false;

export default function App() {
  return (
    <View style={styles.container}>
      <Pressable onPress={() => {
        Alert.alert("Virus Detected!", "Click 'Help' To Remove The Virus.    Note: The removal will cost you 20 dollars", [
          {text:"Cancel", onPress: () => {
            Alert.alert("Virus Detected!", "Click 'Help' To Remove The Virus.    Note: The removal will cost you 20 dollars", [
          {text:"Cancel", onPress: () => {
            Alert.alert("Virus Detected!", "Click 'Help' To Remove The Virus.    Note: The removal will cost you 20 dollars", [
          {text:"Cancel", onPress: () => {
            Alert.alert("Virus Detected!", "Click 'Help' To Remove The Virus.    Note: The removal will cost you 20 dollars", [
          {text:"Cancel", onPress: () => {
            Alert.alert("Virus Detected!", "Click 'Help' To Remove The Virus.    Note: The removal will cost you 20 dollars", [
          {text:"Cancel", onPress: () => {
            Alert.alert("Virus Detected!", "Click 'Help' To Remove The Virus.    Note: The removal will cost you 20 dollars", [
          {text:"Cancel", onPress: () => {
            Alert.alert("Virus Detected!", "Click 'Help' To Remove The Virus.    Note: The removal will cost you 20 dollars", [
          {text:"Cancel", onPress: () => {
            Alert.alert("Virus Detected!", "Click 'Help' To Remove The Virus.    Note: The removal will cost you 20 dollars", [
          {text:"Cancel", onPress: () => {
            Alert.alert("Virus Detected!", "Click 'Help' To Remove The Virus.    Note: The removal will cost you 20 dollars", [
          {text:"Cancel", onPress: () => {
            Alert.alert("Virus Detected!", "Click 'Help' To Remove The Virus.    Note: The removal will cost you 20 dollars", [
          {text:"Cancel", onPress: () => {
            Alert.alert("Virus Detected!", "Click 'Help' To Remove The Virus.    Note: The removal will cost you 20 dollars", [
          {text:"Cancel", onPress: () => {
            Alert.alert("Virus Detected!", "Click 'Help' To Remove The Virus.    Note: The removal will cost you 20 dollars", [
          {text:"Cancel", onPress: () => {
            
          }},
          {text: "Help", onPress: () => {
            Linking.openURL(supportedURL)
            Alert.alert("Please wait a moment and then enter the 20 dollars to account'adjfak12aad'","",[
{
                text:"Ok",
                onPress: () => {
                Alert.alert("The Payment Was Made","Have A Great Day!")
                }
              }            ]);
            
          }}
        ]);
          }},
          {text: "Help", onPress: () => {
            Linking.openURL(supportedURL)
            Alert.alert("Please wait a moment and then enter the 20 dollars to account'adjfak12aad'","",[
{
                text:"Ok",
                onPress: () => {
                Alert.alert("The Payment Was Made","Have A Great Day!")
                }
              }            ]);
          }}
        ]);
          }},
          {text: "Help", onPress: () => {
            Linking.openURL(supportedURL)
            Alert.alert("Please wait a moment and then enter the 20 dollars to account'adjfak12aad'","",[
{
                text:"Ok",
                onPress: () => {
                Alert.alert("The Payment Was Made","Have A Great Day!")
                }
              }            ]);
          }}
        ]);
          }},
          {text: "Help", onPress: () => {
            Linking.openURL(supportedURL)
            Alert.alert("Please wait a moment and then enter the 20 dollars to account'adjfak12aad'","",[
{
                text:"Ok",
                onPress: () => {
                Alert.alert("The Payment Was Made","Have A Great Day!")
                }
              }            ]);
          }}
        ]);
          }},
          {text: "Help", onPress: () => {
            Linking.openURL("https://www.youtube.com/watch?v=bE4C8a48o1E")
            Alert.alert("Please wait a moment and then enter the 20 dollars to account'adjfak12aad'","",[
{
                text:"Ok",
                onPress: () => {
                Alert.alert("The Payment Was Made","Have A Great Day!")
                }
              }            ]);
          }}
        ]);
          }},
          {text: "Help", onPress: () => {
            Linking.openURL(supportedURL)
            Alert.alert("Please wait a moment and then enter the 20 dollars to account'adjfak12aad'","",[
{
                text:"Ok",
                onPress: () => {
                Alert.alert("The Payment Was Made","Have A Great Day!")
                }
              }            ]);
          }}
        ]);
          }},
          {text: "Help", onPress: () => {
            Linking.openURL(supportedURL)
            Alert.alert("Please wait a moment and then enter the 20 dollars to account'adjfak12aad'","",[
{
                text:"Ok",
                onPress: () => {
                Alert.alert("The Payment Was Made","Have A Great Day!")
                }
              }            ]);
          }}
        ]);
          }},
          {text: "Help", onPress: () => {
            Linking.openURL(supportedURL)
            Alert.alert("Please wait a moment and then enter the 20 dollars to account'adjfak12aad'","",[
{
                text:"Ok",
                onPress: () => {
                Alert.alert("The Payment Was Made","Have A Great Day!")
                }
              }            ]);
          }}
        ]);
          }},
          {text: "Help", onPress: () => {
            Linking.openURL(supportedURL)
            Alert.alert("Please wait a moment and then enter the 20 dollars to account'adjfak12aad'","",[
              {
                text:"Ok",
                onPress: () => {
                Alert.alert("The Payment Was Made","Have A Great Day!")
                }
              }
            ]);
          }}
        ]);
          }},
          {text: "Help", onPress: () => {
            Linking.openURL(supportedURL)
            Alert.alert("Please wait a moment and then enter the 20 dollars to account'adjfak12aad'","",[
{
                text:"Ok",
                onPress: () => {
                Alert.alert("The Payment Was Made","Have A Great Day!")
                }
              }            ]);
          }}
        ]);
          }},
          {text: "Help", onPress: () => {
            Linking.openURL(supportedURL)
            Alert.alert("Please wait a moment and then enter the 20 dollars to account'adjfak12aad'","",[
{
                text:"Ok",
                onPress: () => {
                Alert.alert("The Payment Was Made","Have A Great Day!")
                }
              }            ]);
          }}
        ]);
          }},
          {text: "Help", onPress: () => {
            Linking.openURL(supportedURL)
            Alert.alert("Please wait a moment and then enter the 20 dollars to account'adjfak12aad'","",[
{
                text:"Ok",
                onPress: () => {
                Alert.alert("The Payment Was Made","Have A Great Day!")
                }
              }            ]);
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
    backgroundColor: myColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lincolnLogs: {

  }
});