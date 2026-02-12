import { useState, useCallback, useEffect } from "react";
import { PanResponder } from "react-native";

interface UseProgressSliderProps {
  initialValue?: number;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  onValueChange?: (value: number) => void;
  sliderWidth: number;
}

export const useProgressSlider = ({
  initialValue = 50,
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  onValueChange,
  sliderWidth,
}: UseProgressSliderProps) => {
  const [value, setValue] = useState(initialValue);

  // Update internal value when initialValue changes
  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  // Ensure progressPercentage is calculated from the current value
  const progressPercentage = ((value - min) / (max - min)) * 100;

  const updateValueFromPosition = useCallback(
    (x: number) => {
      if (disabled) return;

      const percentage = Math.max(0, Math.min(1, x / sliderWidth));
      const rawValue = min + percentage * (max - min);
      const steppedValue = Math.round(rawValue / step) * step;
      const clampedValue = Math.max(min, Math.min(max, steppedValue));

      setValue(clampedValue);
      onValueChange?.(clampedValue);
    },
    [disabled, sliderWidth, min, max, step, onValueChange],
  );

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => !disabled,
    onMoveShouldSetPanResponder: () => !disabled,
    onPanResponderGrant: (evt) => {
      const { locationX } = evt.nativeEvent;
      updateValueFromPosition(locationX);
    },
    onPanResponderMove: (evt) => {
      const { locationX } = evt.nativeEvent;
      updateValueFromPosition(locationX);
    },
  });

  return {
    value,
    setValue,
    progressPercentage,
    panResponder,
  };
};
