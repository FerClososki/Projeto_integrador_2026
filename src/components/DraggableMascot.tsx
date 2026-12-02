import React, { useMemo, useRef, useState } from 'react';
import { Image, PanResponder, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const SIZE = 64;
const MARGIN = 8;

export function DraggableMascot({ onPress }: { onPress: () => void }) {
  const insets = useSafeAreaInsets();
  const [frame, setFrame] = useState({ width: 0, height: 0 });
  // Relative coordinates keep the mascot on screen when the device rotates.
  const [position, setPosition] = useState({ x: 1, y: 0.45 });
  const minX = insets.left + MARGIN;
  const minY = insets.top + MARGIN;
  const rangeX = Math.max(0, frame.width - insets.right - MARGIN - SIZE - minX);
  const rangeY = Math.max(0, frame.height - insets.bottom - MARGIN - SIZE - minY);
  const current = useRef(position);
  current.current = position;
  const origin = useRef(position);
  const suppressPress = useRef(false);
  const responder = useMemo(() => PanResponder.create({
    // Capture runs before the child Pressable claims the touch. Reset here so
    // a previous drag cannot block the next tap on the mascot.
    onStartShouldSetPanResponderCapture: () => { suppressPress.current = false; return false; },
    onMoveShouldSetPanResponderCapture: (_, gesture) => Math.abs(gesture.dx) > 6 || Math.abs(gesture.dy) > 6,
    onPanResponderGrant: () => {
      origin.current = current.current;
      suppressPress.current = true;
    },
    onPanResponderMove: (_, gesture) => {
      setPosition({
        x: rangeX ? Math.max(0, Math.min(1, origin.current.x + gesture.dx / rangeX)) : 0,
        y: rangeY ? Math.max(0, Math.min(1, origin.current.y + gesture.dy / rangeY)) : 0,
      });
    },
    onPanResponderTerminationRequest: () => false,
  }), [rangeX, rangeY]);

  return (
    <View pointerEvents="box-none" style={styles.overlay} onLayout={event => {
      const { width, height } = event.nativeEvent.layout;
      setFrame({ width, height });
    }}>
      {frame.width > 0 && (
        <View {...responder.panHandlers} style={[styles.position, { left: minX + position.x * rangeX, top: minY + position.y * rangeY }]}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Abrir ajuda da mascote"
            accessibilityHint="Toque para conversar. Arraste para escolher a posição na tela."
            onPress={() => { if (!suppressPress.current) onPress(); }}
            onAccessibilityTap={onPress}
            style={styles.button}
          >
            <Image source={require('../../assets/images/mascote.png.png')} style={styles.image} resizeMode="contain" />
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: { ...StyleSheet.absoluteFillObject, zIndex: 100, elevation: 10 },
  position: { position: 'absolute', width: SIZE, height: SIZE },
  button: { width: SIZE, height: SIZE },
  image: { width: SIZE, height: SIZE },
});
