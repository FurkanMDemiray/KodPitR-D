import { useState, useMemo, useCallback } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Pressable,
} from "react-native";
import CountryPickerModal from "./CountryPickerModal";
import COUNTRIES, { Country, validatePhone } from "./countries";

interface PhoneInputProps {
  onPhoneChange?: (phone: string, isValid: boolean) => void;
  initialCountryCode?: string;
  initialPhone?: string;
}

export default function PhoneInput({
  onPhoneChange,
  initialCountryCode = "US",
  initialPhone = "",
}: PhoneInputProps) {
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(
    COUNTRIES.find((c) => c.code === initialCountryCode) || COUNTRIES[0]
  );
  const [phone, setPhone] = useState(initialPhone);
  const [modalVisible, setModalVisible] = useState(false);
  const [isValid, setIsValid] = useState(false);

  const handlePhoneChange = useCallback(
    (text: string) => {
      const cleaned = text.replace(/[^\d]/g, "");
      setPhone(cleaned);

      if (selectedCountry && cleaned.length >= 3) {
        const valid = validatePhone(cleaned, selectedCountry);
        setIsValid(valid);
        onPhoneChange?.(cleaned, valid);
      } else {
        setIsValid(false);
        onPhoneChange?.(cleaned, false);
      }
    },
    [selectedCountry, onPhoneChange]
  );

  const handleCountrySelect = useCallback((country: Country) => {
    setSelectedCountry(country);
    setModalVisible(false);
    setPhone("");
    setIsValid(false);
  }, []);

  const formattedPhone = useMemo(() => {
    if (!selectedCountry || !phone) return "";
    return `${selectedCountry.dialCode}${phone}`;
  }, [selectedCountry, phone]);

  return (
    <View style={styles.container}>
      <View style={styles.inputRow}>
        <TouchableOpacity
          style={styles.countryButton}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.flag}>{selectedCountry?.flag}</Text>
          <Text style={styles.dialCode}>{selectedCountry?.dialCode}</Text>
          <Text style={styles.chevron}>▼</Text>
        </TouchableOpacity>

        <TextInput
          style={[styles.input, isValid && styles.inputValid]}
          value={phone}
          onChangeText={handlePhoneChange}
          placeholder="Enter phone number"
          placeholderTextColor="#999"
          keyboardType="phone-pad"
          maxLength={15}
        />
      </View>

      {phone.length > 0 && (
        <View style={styles.resultContainer}>
          <Text style={styles.fullNumber}>{formattedPhone}</Text>
          <View
            style={[
              styles.validationBadge,
              isValid ? styles.validBadge : styles.invalidBadge,
            ]}
          >
            <Text
              style={[
                styles.validationText,
                isValid ? styles.validText : styles.invalidText,
              ]}
            >
              {isValid ? "Valid" : "Invalid"}
            </Text>
          </View>
        </View>
      )}

      <CountryPickerModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSelect={handleCountrySelect}
        selectedCountryCode={selectedCountry?.code}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  countryButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 14,
    gap: 6,
  },
  flag: {
    fontSize: 24,
  },
  dialCode: {
    fontSize: 16,
    fontWeight: "500",
    color: "#1a1a1a",
  },
  chevron: {
    fontSize: 10,
    color: "#666",
  },
  input: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: "#1a1a1a",
  },
  inputValid: {
    borderWidth: 2,
    borderColor: "#22c55e",
  },
  resultContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 16,
    paddingHorizontal: 4,
  },
  fullNumber: {
    fontSize: 16,
    color: "#1a1a1a",
    fontWeight: "500",
  },
  validationBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  validBadge: {
    backgroundColor: "#dcfce7",
  },
  invalidBadge: {
    backgroundColor: "#fee2e2",
  },
  validationText: {
    fontSize: 14,
    fontWeight: "600",
  },
  validText: {
    color: "#16a34a",
  },
  invalidText: {
    color: "#dc2626",
  },
});