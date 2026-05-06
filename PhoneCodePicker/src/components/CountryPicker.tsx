import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import CountryPickerModal from "./CountryPickerModal";
import COUNTRIES, { Country } from "./countries";

interface CountryPickerProps {
  onSelect?: (country: Country) => void;
  selectedCountryCode?: string;
}

export default function CountryPicker({
  onSelect,
  selectedCountryCode = "US",
}: CountryPickerProps) {
  const [modalVisible, setModalVisible] = useState(false);

  const selectedCountry =
    COUNTRIES.find((c) => c.code === selectedCountryCode) || COUNTRIES[0];

  const handleSelect = (country: Country) => {
    onSelect?.(country);
  };

  return (
    <View>
      <TouchableOpacity
        style={styles.button}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.flag}>{selectedCountry.flag}</Text>
        <Text style={styles.code}>{selectedCountry.dialCode}</Text>
        <Text style={styles.chevron}>▼</Text>
      </TouchableOpacity>

      <CountryPickerModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSelect={handleSelect}
        selectedCountryCode={selectedCountryCode}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    borderRadius: 12,
    borderWidth: 1,
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 8,
  },
  flag: {
    fontSize: 24,
  },
  code: {
    fontSize: 16,
    fontWeight: "500",
    color: "#1a1a1a",
    flex: 1,
  },
  chevron: {
    fontSize: 12,
    color: "#666",
  },
});
