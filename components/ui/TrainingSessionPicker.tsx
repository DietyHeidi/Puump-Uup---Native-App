import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  Dimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from "react-native";
import { useTheme } from "@/contexts/ThemeContext";

interface TrainingSessionPickerProps {
  value: number;
  onChange: (value: number) => void;
  minValue?: number;
  maxValue?: number;
  step?: number;
}

export function TrainingSessionPicker({
  value = 30,
  onChange,
  minValue = 10,
  maxValue = 60,
  step = 5,
}: TrainingSessionPickerProps) {
  const { colors } = useTheme();
  const scrollViewRef = useRef<ScrollView>(null);
  const [isScrolling, setIsScrolling] = useState(false);
  const itemHeight = 50;
  const visibleItems = 5;
  const containerHeight = itemHeight * visibleItems;

  // Generate values array
  const values = [];
  for (let i = minValue; i <= maxValue; i += step) {
    values.push(i);
  }

  // Add padding items for centering
  const paddingCount = Math.floor(visibleItems / 2);
  const paddedValues = [
    ...Array(paddingCount).fill(null),
    ...values,
    ...Array(paddingCount).fill(null),
  ];

  const currentIndex = values.indexOf(value);

  useEffect(() => {
    if (scrollViewRef.current && currentIndex >= 0) {
      const scrollPosition = currentIndex * itemHeight;
      scrollViewRef.current.scrollTo({
        y: scrollPosition,
        animated: false,
      });
    }
  }, []);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (!isScrolling) return;

    const scrollY = event.nativeEvent.contentOffset.y;
    const index = Math.round(scrollY / itemHeight);
    const selectedValue = values[index];

    if (selectedValue && selectedValue !== value) {
      onChange(selectedValue);
    }
  };

  const handleScrollBeginDrag = () => {
    setIsScrolling(true);
  };

  const handleScrollEndDrag = (
    event: NativeSyntheticEvent<NativeScrollEvent>,
  ) => {
    const scrollY = event.nativeEvent.contentOffset.y;
    const index = Math.round(scrollY / itemHeight);
    const targetScrollY = index * itemHeight;

    scrollViewRef.current?.scrollTo({
      y: targetScrollY,
      animated: true,
    });

    setTimeout(() => setIsScrolling(false), 100);
  };

  return (
    <View className="items-center">
      <View
        style={{
          height: containerHeight,
          width: 240,
          position: "relative",
        }}
      >
        {/* Selection indicator */}
        <View
          className="absolute left-0 right-0 rounded-2xl"
          style={{
            top: itemHeight * Math.floor(visibleItems / 2),
            height: itemHeight,
            backgroundColor: `${colors.primary}15`,
            borderWidth: 2,
            borderColor: colors.primary,
            shadowColor: colors.primary,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.2,
            shadowRadius: 8,
            elevation: 4,
          }}
        />

        <ScrollView
          ref={scrollViewRef}
          showsVerticalScrollIndicator={false}
          snapToInterval={itemHeight}
          decelerationRate="fast"
          onScroll={handleScroll}
          onScrollBeginDrag={handleScrollBeginDrag}
          onScrollEndDrag={handleScrollEndDrag}
          scrollEventThrottle={16}
          contentContainerStyle={{
            paddingVertical: 0,
          }}
        >
          {paddedValues.map((item, index) => {
            const isSelected = item === value;
            const distance = Math.abs(index - (currentIndex + paddingCount));
            const opacity =
              item === null ? 0 : Math.max(0.2, 1 - distance * 0.15);
            const scale =
              item === null ? 1 : Math.max(0.75, 1 - distance * 0.08);

            return (
              <View
                key={index}
                className="items-center justify-center"
                style={{
                  height: itemHeight,
                  transform: [{ scale }],
                }}
              >
                {item !== null && (
                  <Text
                    className="text-3xl font-black"
                    style={{
                      color: isSelected ? colors.primary : colors.text,
                      opacity,
                    }}
                  >
                    {item}
                    <Text
                      className="text-lg font-medium"
                      style={{
                        color: isSelected
                          ? colors.primary
                          : colors.textSecondary,
                        opacity: opacity * 0.8,
                      }}
                    >
                      {" min"}
                    </Text>
                  </Text>
                )}
              </View>
            );
          })}
        </ScrollView>
      </View>
    </View>
  );
}
