import { View } from "react-native";
import { useTheme } from "@/contexts/ThemeContext";

interface HeartRateLineProps {
  lineColor?: string;
  dotColor?: string;
  height?: string;
}

export default function HeartRateLine({
  lineColor,
  dotColor,
  height = "h-6",
}: HeartRateLineProps) {
  const { colors } = useTheme();
  const finalLineColor = lineColor || colors.primary;
  const finalDotColor = dotColor || colors.primary;

  return (
    <View className={`${height} justify-center mt-2`}>
      <View
        className="h-0.5 rounded"
        style={{ backgroundColor: finalLineColor }}
      />
      <View
        className="absolute w-2 h-2 rounded-full left-4"
        style={{ backgroundColor: finalDotColor }}
      />
      <View
        className="absolute w-2 h-2 rounded-full right-6"
        style={{ backgroundColor: finalDotColor }}
      />
    </View>
  );
}
