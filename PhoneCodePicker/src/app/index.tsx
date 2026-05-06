import CountryPicker, {
  Country,
  CountryCode,
} from "@avaiyakapil/react-native-country-picker";
import { useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";

export default function Index() {
  const [countryCode, setCountryCode] = useState<CountryCode>("US");

  return (
    <View style={styles.container}>
      <CountryPicker
        countryCode={countryCode}
        onSelect={(code: CountryCode, country: Country) => {
          setCountryCode(code);
          console.log("Selected country:", country.name?.common);
          console.log("Calling code:", country.callingCode[0]);
        }}
        //containerStyle={{ width: "60%" }}
      />
      <View style={styles.phoneInput}>
        <TextInput
          placeholder="Enter phone number"
          style={{ fontSize: 16, fontWeight: "bold" }}
          keyboardType="numeric"
        ></TextInput>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 20,
  },
  phoneInput: {
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 14,
    width: "60%",
  },
});
