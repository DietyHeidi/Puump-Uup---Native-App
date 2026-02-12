import { ScrollView, View, TouchableOpacity, Text } from "react-native";
import { useTheme } from "@/contexts/ThemeContext";

interface Tab {
  id: string;
  label: string;
}

interface FilterTabsProps {
  tabs?: Tab[];
  activeTab?: string;
  onTabPress?: (tabId: string) => void;
}

export default function FilterTabs({
  tabs = [
    { id: "all", label: "All type" },
    { id: "strength", label: "Strength" },
    { id: "chest", label: "Chest" },
    { id: "arm", label: "Arm" },
  ],
  activeTab = "all",
  onTabPress,
}: FilterTabsProps) {
  const { colors } = useTheme();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      className="mb-4"
      style={{ backgroundColor: colors.background }}
    >
      <View className="flex-row px-4" style={{ gap: 8 }}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.id}
            className="px-4 py-2 rounded-full"
            style={{
              backgroundColor:
                activeTab === tab.id ? colors.primary : colors.cardBackground,
            }}
            onPress={() => onTabPress?.(tab.id)}
          >
            <Text
              className="font-medium"
              style={{
                color: activeTab === tab.id ? colors.background : colors.text,
              }}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}
