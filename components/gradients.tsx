import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import {Canvas,RadialGradient,Rect, vec} from '@shopify/react-native-skia'

const Gradient = () => {
  return (
    <View style={StyleSheet.absoluteFill}>
   <Canvas style={{flex: 1}}>
    <Rect x={0} y={0} width={256} height={256}>
    <RadialGradient
    c={vec(128, 128)}
    r={128}
    colors={['blue','yellow']}
    />
    </Rect>
   </Canvas>
    </View>
  )
}

export default Gradient

const styles = StyleSheet.create({})