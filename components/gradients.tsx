import { Dimensions, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import {Blur, Canvas,RadialGradient,Rect, vec} from '@shopify/react-native-skia'
import { useDerivedValue, useSharedValue } from 'react-native-reanimated';

const {width, height} = Dimensions.get("screen");

const VISUAL_CONFIG = {
    blur:9, 
    center: {
        x: width / 2,
        y: height / 2,
    },
} as const;

type GradientPosition = "top" | "bottom" | "center";
interface GradientProps{
    position: GradientPosition,
    isSpeaking: boolean,
}

const Gradient = ({position}: GradientProps) => {
    const animateY = useSharedValue(0);
    const center = useDerivedValue(() => {
        return vec(VISUAL_CONFIG.center.x, animateY.value)
    })
  return (
    <View style={StyleSheet.absoluteFill}>
   <Canvas style={{flex: 1}}>
    <Rect x={0} y={0} width={width} height={height}>
    <RadialGradient
    c={center}
    r={128}
    colors={[Colors.gray,Colors.white,Colors.blue,Colors.white]}
    />
    <Blur blur={VISUAL_CONFIG.blur} mode={"clamp"}/>
    </Rect>
   </Canvas>
    </View>
  )
}



export default Gradient

const Colors = {
    white: "#ffffff",
    blue: "#0000FF",
    yellow: "#FFFF00",
    red: "#FF0000",
    green: "#00FF00",
    purple: "#800080",
    orange: "#FFA500",
    brown: "#A52A2A",
    gray: "#808080",
    black: "#000000",
 }


const styles = StyleSheet.create({})