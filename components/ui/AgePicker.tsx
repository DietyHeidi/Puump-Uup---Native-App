import React, {
  useState,
  useRef,
  useEffect,
  useMemo,
  useCallback,
} from "react";
import {
  View,
  Text,
  FlatList,
  NativeSyntheticEvent,
  NativeScrollEvent,
  ListRenderItem,
} from "react-native";
import { useTheme } from "@/contexts/ThemeContext";

// Constants
const ITEM_HEIGHT = 60;
const VISIBLE_ITEMS = 5;
const SCROLL_DELAY = 100;
const SCROLL_THROTTLE = 8;

// Types
interface AgePickerProps {
  value: number;
  onChange: (value: number) => void;
  minValue?: number;
  maxValue?: number;
}

interface ItemStyleConfig {
  opacity: number;
  scale: number;
  fontSize: number;
}

interface RenderItemProps {
  item: number;
  index: number;
}

// Utility functions
const generateAgeValues = (min: number, max: number): number[] => {
  const values: number[] = [];
  for (let i = max; i >= min; i--) {
    values.push(i);
  }
  return values;
};

const calculateItemStyles = (
  index: number,
  selectedIndex: number,
  visibleItems: number,
): ItemStyleConfig => {
  const isSelected = index === selectedIndex;
  const distance = Math.abs(index - selectedIndex);
  const maxDistance = Math.floor(visibleItems / 2);
  const normalizedDistance = Math.min(distance, maxDistance) / maxDistance;

  if (isSelected) {
    return {
      opacity: 1,
      scale: 1.1,
      fontSize: 32,
    };
  }

  return {
    opacity: Math.max(0.3, 1 - normalizedDistance * 0.7),
    scale: Math.max(0.8, 1 - normalizedDistance * 0.2),
    fontSize: Math.max(22, 28 - normalizedDistance * 6),
  };
};

const clampIndex = (index: number, maxIndex: number): number => {
  return Math.max(0, Math.min(index, maxIndex));
};

export function AgePicker({
  value = 25,
  onChange,
  minValue = 16,
  maxValue = 80,
}: AgePickerProps) {
  const { colors } = useTheme();
  const flatListRef = useRef<FlatList>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const lastScrollY = useRef(0);
  const scrollDirection = useRef<"up" | "down" | null>(null);

  // Memoized values
  const containerHeight = useMemo(() => ITEM_HEIGHT * VISIBLE_ITEMS, []);
  const values = useMemo(
    () => generateAgeValues(minValue, maxValue),
    [minValue, maxValue],
  );
  const paddingVertical = useMemo(
    () => ITEM_HEIGHT * Math.floor(VISIBLE_ITEMS / 2),
    [],
  );
  const selectionIndicatorTop = useMemo(
    () => ITEM_HEIGHT * Math.floor(VISIBLE_ITEMS / 2),
    [],
  );

  // Initialize selected index based on value
  useEffect(() => {
    const initialIndex = values.indexOf(value);
    if (initialIndex >= 0) {
      setSelectedIndex(initialIndex);
      // Scroll to initial position after a short delay
      const timeoutId = setTimeout(() => {
        flatListRef.current?.scrollToIndex({
          index: initialIndex,
          animated: false,
        });
      }, SCROLL_DELAY);

      return () => clearTimeout(timeoutId);
    }
  }, [values, value]);

  // Scroll handler
  const handleScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const scrollY = event.nativeEvent.contentOffset.y;
      const currentScrollDirection =
        scrollY > lastScrollY.current ? "down" : "up";
      lastScrollY.current = scrollY;
      scrollDirection.current = currentScrollDirection;

      const currentIndex = Math.round(scrollY / ITEM_HEIGHT);
      const clampedIndex = clampIndex(currentIndex, values.length - 1);

      if (clampedIndex !== selectedIndex) {
        setSelectedIndex(clampedIndex);
      }
    },
    [selectedIndex, values],
  );

  // Handle momentum scroll end to snap to nearest item
  const handleMomentumScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const scrollY = event.nativeEvent.contentOffset.y;
      const exactIndex = scrollY / ITEM_HEIGHT;

      // Snap to the nearest item with precise positioning
      const targetIndex = Math.round(exactIndex);
      const clampedIndex = clampIndex(targetIndex, values.length - 1);
      const targetOffset = clampedIndex * ITEM_HEIGHT;

      // Use scrollToOffset for more precise control
      flatListRef.current?.scrollToOffset({
        offset: targetOffset,
        animated: true,
      });

      setSelectedIndex(clampedIndex);
      onChange(values[clampedIndex]);
    },
    [values, onChange],
  );

  // Item layout calculator
  const getItemLayout = useCallback(
    (_: any, index: number) => ({
      length: ITEM_HEIGHT,
      offset: ITEM_HEIGHT * index,
      index,
    }),
    [],
  );

  // Scroll failure handler
  const handleScrollToIndexFailed = useCallback(
    (info: { index: number; averageItemLength: number }) => {
      const timeoutId = setTimeout(() => {
        flatListRef.current?.scrollToOffset({
          offset: info.averageItemLength * info.index,
          animated: true,
        });
      }, SCROLL_DELAY);

      return () => clearTimeout(timeoutId);
    },
    [],
  );

  // Render item component
  const renderItem: ListRenderItem<number> = useCallback(
    ({ item, index }: RenderItemProps) => {
      const isSelected = index === selectedIndex;
      const { opacity, scale, fontSize } = calculateItemStyles(
        index,
        selectedIndex,
        VISIBLE_ITEMS,
      );

      return (
        <View
          style={{
            height: ITEM_HEIGHT,
            justifyContent: "center",
            alignItems: "center",
            transform: [{ scale }],
          }}
        >
          <Text
            style={{
              color: isSelected ? colors.primary : colors.text,
              opacity,
              fontSize,
              fontWeight: "bold",
              textAlign: "center",
            }}
          >
            {item}
          </Text>
        </View>
      );
    },
    [selectedIndex, colors.primary, colors.text],
  );

  // Key extractor
  const keyExtractor = useCallback(
    (item: number, index: number) => index.toString(),
    [],
  );

  return (
    <View className="items-center">
      <View
        style={{
          height: containerHeight,
          width: 120,
          position: "relative",
        }}
      >
        {/* Selection indicator */}
        <View
          className="absolute left-0 right-0 rounded-2xl"
          style={{
            top: selectionIndicatorTop,
            height: ITEM_HEIGHT,
            backgroundColor: `${colors.primary}10`,
            borderWidth: 2,
            borderColor: `${colors.primary}40`,
            zIndex: 1,
          }}
        />

        <FlatList
          ref={flatListRef}
          data={values}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          getItemLayout={getItemLayout}
          showsVerticalScrollIndicator={false}
          snapToInterval={ITEM_HEIGHT}
          snapToAlignment="center"
          decelerationRate="fast"
          onScroll={handleScroll}
          onMomentumScrollEnd={handleMomentumScrollEnd}
          scrollEventThrottle={SCROLL_THROTTLE}
          contentContainerStyle={{
            paddingVertical,
          }}
          style={{
            height: containerHeight,
          }}
          bounces={true}
          onScrollToIndexFailed={handleScrollToIndexFailed}
          removeClippedSubviews={true}
          initialNumToRender={VISIBLE_ITEMS + 2}
          maxToRenderPerBatch={VISIBLE_ITEMS + 2}
          windowSize={VISIBLE_ITEMS + 4}
        />
      </View>

      {/* Age label */}
      <Text
        className="text-sm font-medium mt-2"
        style={{
          color: colors.textSecondary,
        }}
      >
        years old
      </Text>
    </View>
  );
}
