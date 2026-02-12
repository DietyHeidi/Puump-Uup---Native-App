import React, { useEffect } from "react";
import { View, ViewProps } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  runOnJS,
} from "react-native-reanimated";
import { useSmoothTransitions } from "@/hooks/useSmootTransitions";

interface AnimatedViewProps extends ViewProps {
  children: React.ReactNode;
  animationType?: "fade" | "slide" | "scale" | "spring";
  duration?: number;
  delay?: number;
  onAnimationComplete?: () => void;
}

export default function AnimatedView({
  children,
  animationType = "fade",
  duration = 300,
  delay = 0,
  onAnimationComplete,
  style,
  ...props
}: AnimatedViewProps) {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(20);
  const scale = useSharedValue(0.95);

  useSmoothTransitions();

  useEffect(() => {
    const startAnimation = () => {
      switch (animationType) {
        case "fade":
          opacity.value = withTiming(1, { duration }, (finished) => {
            if (finished && onAnimationComplete) {
              runOnJS(onAnimationComplete)();
            }
          });
          break;
        case "slide":
          opacity.value = withTiming(1, { duration: duration / 2 });
          translateY.value = withTiming(0, { duration }, (finished) => {
            if (finished && onAnimationComplete) {
              runOnJS(onAnimationComplete)();
            }
          });
          break;
        case "scale":
          opacity.value = withTiming(1, { duration: duration / 2 });
          scale.value = withTiming(1, { duration }, (finished) => {
            if (finished && onAnimationComplete) {
              runOnJS(onAnimationComplete)();
            }
          });
          break;
        case "spring":
          opacity.value = withTiming(1, { duration: duration / 2 });
          scale.value = withSpring(
            1,
            {
              damping: 15,
              stiffness: 150,
            },
            (finished) => {
              if (finished && onAnimationComplete) {
                runOnJS(onAnimationComplete)();
              }
            },
          );
          break;
      }
    };

    const timer = setTimeout(startAnimation, delay);
    return () => clearTimeout(timer);
  }, [animationType, duration, delay, onAnimationComplete]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
      transform: [{ translateY: translateY.value }, { scale: scale.value }],
    };
  });

  return (
    <Animated.View style={[animatedStyle, style]} {...props}>
      {children}
    </Animated.View>
  );
}
