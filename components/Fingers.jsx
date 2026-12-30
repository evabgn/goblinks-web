import LottieView from "../webshims/lottie";
import { useEffect, useRef, useState } from "react";
import { Animated, Image, StyleSheet, Vibration, View } from "react-native";
import { Colors } from "../constants/Colors";
import ThemedText from "./ui/ThemedText";
import { isTouch } from "../webshims/device";

const AnimatedLottie = Animated.createAnimatedComponent(LottieView);

const AnimatedThemedText = Animated.createAnimatedComponent(ThemedText);

export default function Fingers({ onHandDetected }) {
  const MIN_TOUCHES = 2;
  const HOLD_TIME = 2500;

  const [detected, setDetected] = useState(false);
  const [isShining, setIsShining] = useState(false);
  const [touchCount, setTouchCount] = useState(0);
  const isVibratingRef = useRef(false);

  const phraseBank = [
    "Le voile gobelin s'ouvre…",
    "Les runes murmurent ton nom...",
    "Un souffle ancien te reconnaît...",
    "La guilde sourit à ta présence...",
    "Les esprits gobelins s'éveillent...",
  ];
  
  // Control vibration based on finger count and detected
  useEffect(() => {
    if (touchCount === MIN_TOUCHES && !detected) {
      if (!isVibratingRef.current) {
        Vibration.vibrate([0, 60, 80, 60, 400], true);
        isVibratingRef.current = true;
      }
    } else {
      if (isVibratingRef.current) {
        Vibration.cancel();
        isVibratingRef.current = false;
      }
    }
  }, [touchCount, detected]);
  
  const currentPhraseRef = useRef(null);

  const timerRef = useRef(null);
  const shineAnim = useRef(new Animated.Value(0)).current;

  const animatedTextColor = shineAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [Colors.brownText, Colors.dark.magicGreen],
  });

  // ---------------- Glow animation ----------------
  const startShine = () => {
    
    currentPhraseRef.current = phraseBank[Math.floor(Math.random() * phraseBank.length)];
    Animated.loop(
      Animated.sequence([
        Animated.timing(shineAnim, {
          toValue: 1,
          duration: 100,
          useNativeDriver: false,
        }),
        Animated.timing(shineAnim, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: false,
        }),
      ])
    ).start();
  };

  const stopShine = () => {
    shineAnim.stopAnimation();
    shineAnim.setValue(0);
    currentPhraseRef.current = null;
  };

  // ---------------- Timer logic ----------------
  const startHoldTimer = () => {
    timerRef.current = setTimeout(() => {
      setDetected(true);
      // ensure vibration is stopped immediately when detection fires
      if (isVibratingRef.current) {
        Vibration.cancel();
        isVibratingRef.current = false;
      }
      onHandDetected && onHandDetected();
    }, HOLD_TIME);
  };

  const cancelHold = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setDetected(false);
    if (isVibratingRef.current) {
      Vibration.cancel();
      isVibratingRef.current = false;
    }
  };

  // ---------------- Touch Zone ----------------
  const processTouches = (touches) => {
    const count = touches.length;
    setTouchCount(count);

    if (count !== MIN_TOUCHES) {
      setIsShining(false);
      stopShine();
      cancelHold();
      return;
    }

    if (count === MIN_TOUCHES) {
      if (!timerRef.current) startHoldTimer();
      if (!isShining) {
        setIsShining(true);
        startShine();
      }
    }
  };


  return (
    <View style={styles.container}>
      <AnimatedLottie
        pointerEvents="none"
        source={require('../assets/lottie/Magma.json')}
        autoPlay
        loop
        style={{
          width: '100%',
          maxHeight: 300,
          alignSelf: 'center',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          marginVertical: -30,
          transform: [{ scale: shineAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.2] }) }],
          opacity: isShining ? 1 : 0.9,
        }}
      />

      <View
        style={styles.touchZone}
        onTouchStart={(e) => processTouches(e.nativeEvent.touches)}
        onTouchMove={(e) => processTouches(e.nativeEvent.touches)}
        onTouchEnd={(e) => {
          processTouches(e.nativeEvent.touches);
        }}
        {...(isTouch() ? {} : { onMouseDown: () => processTouches([1, 2]), onMouseUp: () => processTouches([]), onMouseLeave: () => processTouches([]) })}
      >
      {/* Glow background */}
      <Animated.View
        style={[
          styles.glow,
          {
            backgroundColor: shineAnim.interpolate({
              inputRange: [0, 1],
              outputRange: ["#3e351500", "#3b5c3714"],
            }),
            shadowOpacity: isShining ? 0.5 : 0,
          },
        ]}
      />

      <View style={styles.contentOverlay}>
        <AnimatedThemedText
          font="merriweather"
          style={[styles.textFingers, { color: animatedTextColor }]}
        >
          {detected
            ? "Main gobeline reconnue"
            : isShining && currentPhraseRef.current
              ? currentPhraseRef.current
              : isTouch() ? `Pose ${MIN_TOUCHES} doigts ici pour découvrir ta guilde.` : "Garde le clic appuyé ici pour découvrir ta guilde."}
        </AnimatedThemedText>

        <View style={styles.iconsRow}>
          <Image
            source={require("../assets/ui/guilds/digital-touch-right.webp")}
            style={styles.icon}
            resizeMode="contain"
          />
          <Image
            source={require("../assets/ui/guilds/digital-touch-left.webp")}
            style={styles.icon}
            resizeMode="contain"
          />
        </View>
      </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flex: 1,
  },
  touchZone: {
    width: "100%",
    flex: 1,
    paddingBottom: 24,
    backgroundColor: "#edb55525",
    borderRadius: 16,
    justifyContent: "flex-end",
    alignItems: "center",
    paddingHorizontal: 24,
    overflow: "hidden", 
  },

  glow: {
    ...StyleSheet.absoluteFillObject,
    shadowColor: "#1ba7325d",
    shadowRadius: 25,
  },

  contentOverlay: {
    width: "100%",
    zIndex: 2,
    alignItems: "center",
    gap: 12,
  },
  iconsRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 14,
  },
  icon: {
    width: 100,
    height: 100,
  },

  textFingers: {
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0.2,
    textAlign: "center",
    width: "100%",
    paddingHorizontal: 12,
  },
});
