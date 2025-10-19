import { Blur, Canvas, RadialGradient, Rect, vec } from '@shopify/react-native-skia';
import React, { useEffect } from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import { useDerivedValue, useSharedValue, withRepeat, withSpring, withTiming } from 'react-native-reanimated';

const {width, height} = Dimensions.get("screen");

const VISUAL_CONFIG = {
    blur:9, 
    center: {
        x: width / 2,
        y: height / 2,
    },
} as const;

const ANIMATION_CONFIG = {
    durations:{
        MOUNT:2000,
        SPEAKING_TRANSITION: 1000,
        QUIET_TRANSITION: 400,
        PULSE:1000,
    },
    spring:{
        damping:10,
        stiffness: 50,
    }
} as const;

const RADIUS_CONFIG = {
    minScale:0.6,
    maxScale:1.4,
    speakingScale:3.0,
    quiteScale:0.6,
    baseRadius:{
        default: width,
        speaking: width / 5,
    }

} as const;

type GradientPosition = "top" | "bottom" | "center";
interface GradientProps{
    position: GradientPosition,
    isSpeaking: boolean,
}

const getTargetY = (pos: GradientPosition): number => {
switch(pos){
    case "top":
        return 0;
    case "center":
        return VISUAL_CONFIG.center.y
    case "bottom":
        return height;
    default:
        return VISUAL_CONFIG.center.y
}
}

const calculateRadiusBounds = (baseRadius: number) => {
    "worklet";
    return{
        min:baseRadius * RADIUS_CONFIG.minScale,
        max:baseRadius * RADIUS_CONFIG.maxScale,
    };
};

const calculateTargetRadius = (isSpeaking: boolean, baseRadius: number) => {
   "worklet";
 const {min, max} = calculateRadiusBounds(baseRadius);  
 const scale = isSpeaking ? RADIUS_CONFIG.speakingScale : RADIUS_CONFIG.quiteScale;
 return min + (max - min) * scale;
}

const Gradient = ({position,isSpeaking}: GradientProps) => {
    const animateY = useSharedValue(0);
    const radiusScale = useSharedValue(1);
    const baseRadiusValue = useSharedValue(RADIUS_CONFIG.baseRadius.default);
    const mountRadius = useSharedValue(0);
    const center = useDerivedValue(() => {
        return vec(VISUAL_CONFIG.center.x, animateY.value)
    })

const animatedRadius = useDerivedValue(() => {
    const {min, max} = calculateRadiusBounds(baseRadiusValue.value);
    const calculatedRadius = min + (max - min) * radiusScale.value;
    return mountRadius.value < calculatedRadius ? mountRadius.value : calculatedRadius; 
})
useEffect(() => {
const targetY = getTargetY(position);
animateY.value = withSpring(targetY,ANIMATION_CONFIG.spring )
}, [position, animateY])
useEffect(() => {
    animateY.value = getTargetY(position);
    // eslint-disable-next-line react-hooks/exhaustive-deps
},[])
useEffect(() => {
    const targetRadius = calculateTargetRadius(isSpeaking, RADIUS_CONFIG.baseRadius.default);
    mountRadius.value = withTiming(targetRadius, {
        duration: ANIMATION_CONFIG.durations.MOUNT,
    });

},[]);

useEffect(() => {
    const  duration = ANIMATION_CONFIG.durations.SPEAKING_TRANSITION;
    if(isSpeaking){
        baseRadiusValue.value = withTiming(RADIUS_CONFIG.baseRadius.speaking);
        animateY.value = withTiming(getTargetY("center"), {duration});
    }
    else{
        baseRadiusValue.value = withTiming(RADIUS_CONFIG.baseRadius.default);
        animateY.value = withTiming(getTargetY(position), {duration});
    }

}, [isSpeaking,baseRadiusValue,animateY,position]);

useEffect(() => {
if(isSpeaking){
    radiusScale.value = withRepeat(withTiming(RADIUS_CONFIG.speakingScale, {duration: ANIMATION_CONFIG.durations.PULSE}), -1, true)
}
else{
    radiusScale.value = withTiming(RADIUS_CONFIG.quiteScale, {duration: ANIMATION_CONFIG.durations.QUIET_TRANSITION});
}
},[isSpeaking, radiusScale])

  return (
    <View style={StyleSheet.absoluteFill}>
   <Canvas style={{flex: 1}}>
    <Rect x={0} y={0} width={width} height={height}>
    <RadialGradient
    c={center}
    r={animatedRadius}
    colors={[Colors.gray,Colors.white,Colors.white]}
    />
    <Blur blur={VISUAL_CONFIG.blur} mode={"clamp"}/>
    </Rect>
   </Canvas>
    </View>
  )
}



export default Gradient

const Colors = {
    white: "#BE91BE",
    blue: "#8686AC",
    yellow: "#FFFF00",
    red: "#FF0000",
    green: "#00FF00",
    purple: "#800080",
    orange: "#FFA500",
    brown: "#A52A2A",
    gray: "#FFA896",
    black: "#000000",
 }


const styles = StyleSheet.create({})