import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  ScrollView,
  Dimensions,
} from "react-native";
import { Calendar, X } from "lucide-react-native";
import { useTheme } from "@/contexts/ThemeContext";

interface DateOfBirthPickerProps {
  value: string;
  onDateChange: (date: string) => void;
  placeholder?: string;
}

const { height: SCREEN_HEIGHT } = Dimensions.get("window");

const DateOfBirthPicker: React.FC<DateOfBirthPickerProps> = ({
  value,
  onDateChange,
  placeholder = "Select Date",
}) => {
  const { colors } = useTheme();
  const [isVisible, setIsVisible] = useState(false);
  const [selectedDay, setSelectedDay] = useState("01");
  const [selectedMonth, setSelectedMonth] = useState("01");
  const [selectedYear, setSelectedYear] = useState("1990");

  // Parse existing value if provided
  React.useEffect(() => {
    if (value && value.includes("/")) {
      const [day, month, year] = value.split("/");
      if (day && month && year) {
        setSelectedDay(day.padStart(2, "0"));
        setSelectedMonth(month.padStart(2, "0"));
        setSelectedYear(year);
      }
    }
  }, [value]);

  const days = Array.from({ length: 31 }, (_, i) =>
    (i + 1).toString().padStart(2, "0"),
  );
  const months = [
    { value: "01", label: "Jan" },
    { value: "02", label: "Feb" },
    { value: "03", label: "Mar" },
    { value: "04", label: "Apr" },
    { value: "05", label: "May" },
    { value: "06", label: "Jun" },
    { value: "07", label: "Jul" },
    { value: "08", label: "Aug" },
    { value: "09", label: "Sep" },
    { value: "10", label: "Oct" },
    { value: "11", label: "Nov" },
    { value: "12", label: "Dec" },
  ];
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 100 }, (_, i) =>
    (currentYear - i).toString(),
  );

  const handleConfirm = () => {
    const formattedDate = `${selectedDay}/${selectedMonth}/${selectedYear}`;
    onDateChange(formattedDate);
    setIsVisible(false);
  };

  const renderScrollPicker = (
    data: Array<{ value: string; label: string } | string>,
    selectedValue: string,
    onSelect: (value: string) => void,
    title: string,
  ) => {
    return (
      <View style={{ flex: 1, marginHorizontal: 8 }}>
        <Text
          style={{
            color: colors.text,
            fontSize: 16,
            fontWeight: "600",
            textAlign: "center",
            marginBottom: 16,
          }}
        >
          {title}
        </Text>
        <ScrollView
          style={{
            maxHeight: SCREEN_HEIGHT * 0.3,
            backgroundColor: colors.cardBackground,
            borderRadius: 12,
          }}
          showsVerticalScrollIndicator={false}
        >
          {data.map((item, index) => {
            const itemValue = typeof item === "string" ? item : item.value;
            const itemLabel = typeof item === "string" ? item : item.label;
            const isSelected = itemValue === selectedValue;

            return (
              <TouchableOpacity
                key={index}
                style={{
                  paddingVertical: 16,
                  paddingHorizontal: 20,
                  backgroundColor: isSelected ? colors.primary : "transparent",
                  borderRadius: 8,
                  marginVertical: 2,
                  marginHorizontal: 8,
                }}
                onPress={() => onSelect(itemValue)}
              >
                <Text
                  style={{
                    color: isSelected ? colors.background : colors.text,
                    fontSize: 16,
                    fontWeight: isSelected ? "600" : "400",
                    textAlign: "center",
                  }}
                >
                  {itemLabel}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    );
  };

  return (
    <>
      <TouchableOpacity
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: colors.background,
          borderRadius: 12,
          paddingHorizontal: 16,
          paddingVertical: 16,
          borderWidth: 1,
          borderColor: value
            ? colors.primary
            : colors.border || "rgba(255,255,255,0.1)",
        }}
        onPress={() => setIsVisible(true)}
      >
        <Calendar
          size={20}
          color={colors.textSecondary}
          style={{ marginRight: 12 }}
        />
        <Text
          style={{
            flex: 1,
            color: value ? colors.text : colors.textSecondary,
            fontSize: 16,
            fontWeight: "400",
          }}
        >
          {value || placeholder}
        </Text>
      </TouchableOpacity>

      <Modal
        visible={isVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setIsVisible(false)}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: colors.overlay,
            justifyContent: "flex-end",
          }}
        >
          <View
            style={{
              backgroundColor: colors.background,
              borderTopLeftRadius: 24,
              borderTopRightRadius: 24,
              paddingTop: 24,
              paddingBottom: 40,
              paddingHorizontal: 24,
              maxHeight: SCREEN_HEIGHT * 0.7,
            }}
          >
            {/* Header */}
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 24,
              }}
            >
              <Text
                style={{
                  color: colors.text,
                  fontSize: 20,
                  fontWeight: "bold",
                }}
              >
                Select Date of Birth
              </Text>
              <TouchableOpacity
                onPress={() => setIsVisible(false)}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 16,
                  backgroundColor: colors.cardBackground,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <X size={18} color={colors.text} />
              </TouchableOpacity>
            </View>

            {/* Date Pickers */}
            <View style={{ flexDirection: "row", marginBottom: 24 }}>
              {renderScrollPicker(days, selectedDay, setSelectedDay, "Day")}
              {renderScrollPicker(
                months,
                selectedMonth,
                setSelectedMonth,
                "Month",
              )}
              {renderScrollPicker(years, selectedYear, setSelectedYear, "Year")}
            </View>

            {/* Action Buttons */}
            <View style={{ flexDirection: "row", gap: 12 }}>
              <TouchableOpacity
                style={{
                  flex: 1,
                  paddingVertical: 16,
                  borderRadius: 12,
                  alignItems: "center",
                  backgroundColor: colors.cardBackground,
                }}
                onPress={() => setIsVisible(false)}
              >
                <Text
                  style={{
                    color: colors.text,
                    fontSize: 16,
                    fontWeight: "600",
                  }}
                >
                  Cancel
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  flex: 1,
                  paddingVertical: 16,
                  borderRadius: 12,
                  alignItems: "center",
                  backgroundColor: colors.primary,
                }}
                onPress={handleConfirm}
              >
                <Text
                  style={{
                    color: colors.background,
                    fontSize: 16,
                    fontWeight: "600",
                  }}
                >
                  Confirm
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};

export default DateOfBirthPicker;
