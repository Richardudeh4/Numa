import {SignIn} from "@/components/clerk/SignIn";
import Gradient from "@/components/gradients";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <>
   
       <SignIn signUpUrl="/sign-up" scheme="numa"/>
    </>
  );
}
