import PhoneInput from "@/components/PhoneInput";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import COUNTRIES, { Country } from "../components/countries";

const customPicker = () => {
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isValid, setIsValid] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Phone Input</Text>
      <Text style={styles.subtitle}>Custom Phone Input with Validation</Text>

      <View style={styles.inputContainer}>
        <PhoneInput
          initialCountryCode="US"
          onPhoneChange={(phone, valid) => {
            setPhoneNumber(phone);
            setIsValid(valid);
          }}
        />
      </View>

      <View style={styles.info}>
        <Text style={styles.infoTitle}>Supported Countries:</Text>
        <Text style={styles.infoText}>{COUNTRIES.length} countries</Text>
      </View>
    </View>
  );
};

export default customPicker;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    marginBottom: 32,
  },
  inputContainer: {
    width: "100%",
    paddingHorizontal: 16,
  },
  info: {
    marginTop: 32,
    alignItems: "center",
  },
  infoTitle: {
    fontSize: 14,
    color: "#666",
  },
  infoText: {
    fontSize: 16,
    color: "#007AFF",
    fontWeight: "500",
  },
});
