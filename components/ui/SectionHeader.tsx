import { View, Text, TouchableOpacity } from "react-native";
import { useTheme } from "@/contexts/ThemeContext";

interface SectionHeaderProps {
  title?: string;
  actionText?: string;
  onActionPress?: () => void;
  showAction?: boolean;
}

export default function SectionHeader({
  title = "Section Title",
  actionText = "See All",
  onActionPress,
  showAction = true,
}: SectionHeaderProps) {
  const { colors } = useTheme();

  return (
    <View
      className="flex-row justify-between items-center px-4 mb-4"
      style={{ backgroundColor: colors.background }}
    >
      <Text className="text-lg font-bold" style={{ color: colors.text }}>
        {title}
      </Text>
      {showAction && (
        <TouchableOpacity onPress={onActionPress}>
          <Text
            className="text-sm font-medium"
            style={{ color: colors.primary }}
          >
            {actionText}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
