import { View } from "react-native";
import { useTheme } from "@/contexts/ThemeContext";

interface MiniBarChartProps {
  data?: number[];
  barColor?: string;
  height?: string;
}

export default function MiniBarChart({
  data = [20, 35, 45, 60, 40],
  barColor,
  height = "h-8",
}: MiniBarChartProps) {
  const { colors } = useTheme();
  const maxValue = Math.max(...data);
  const finalBarColor = barColor || colors.primary;

  return (
    <View className={`flex-row items-end ${height} mt-2`} style={{ gap: 4 }}>
      {data.map((value, index) => {
        const heightPercentage = (value / maxValue) * 100;
        return (
          <View
            key={index}
            className="w-2 rounded-t"
            style={{
              backgroundColor: finalBarColor,
              height: `${heightPercentage}%`,
            }}
          />
        );
      })}
    </View>
  );
}
