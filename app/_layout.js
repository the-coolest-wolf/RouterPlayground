import { Stack } from "expo-router";

export default function RootLayout(){
  return(
    <Stack>
      <Stack.Screen name="spyro" options={{title: "Spyro Page"}}/>
      <Stack.Screen name="index" options={{title: "Index Page"}}/>
        <Stack.Screen name="watershipdown" options={{title: "Watershipdown Page"}}/>
    </Stack>
  );
}