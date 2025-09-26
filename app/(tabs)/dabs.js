import {Button,Alert, View, Linking, Text} from "react-native";
import React, { useCallback } from "react";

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



export default function App(){
  return(
    <View>
      <OpenURLButton url={supportedURL}>open the URL?</OpenURLButton>
    </View>

  );
}