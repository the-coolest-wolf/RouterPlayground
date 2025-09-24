import {Tabs} from "expo-router";

export default function TabLayout(){
  return(
    <Tabs
      screenOptions={{
        headerShown: false
      }}
    >

      <Tabs.Screen name="crabs" options={{title: "Crab Rave"}}/>
      <Tabs.Screen name="jabs" options={{title: "Jab Rave"}}/>
      <Tabs.Screen name="dabs" options={{title: "Dab Rave"}}/>
    </Tabs>
  )
}