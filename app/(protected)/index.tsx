import {SignOutButton} from "@/components/clerk/SignOutButton";
import {Gradient} from "@/components/gradients";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <>
     <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Numa Protected route</Text>
      <SignOutButton/>
    </View>
    <Gradient/>
    </>
   
  );
}
