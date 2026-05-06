import React, { useEffect, useRef, useState } from "react";
import { Alert, Button, StyleSheet, View } from "react-native";
import CountryPicker from "react-native-country-picker-modal";
import PhoneInput from "react-native-phone-input";

export default function App() {
  const [phoneNumber, setPhoneNumber] = useState("234");
  const [countryCode, setCountryCode] = useState("ng");
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [countryPickerVisible, setCountryPickerVisible] = useState(false);
  const phoneInputRef = useRef(null);

  const onSelectCountry = (country: React.SetStateAction<null>) => {
    setCountryCode(country.cca2);
    setSelectedCountry(country);
    setCountryPickerVisible(false);
    setPhoneNumber(country.callingCode.toString());
    if (phoneInputRef.current) {
      phoneInputRef.current.selectCountry(country.cca2.toLowerCase());
    }
  };

  const toggleCountryPicker = () => {
    setCountryPickerVisible(!countryPickerVisible);
  };

  const onSubmit = () => {
    Alert.alert(
      "Form Submitted",
      `Phone Number: ${phoneNumber} 
      \nCountry Code: ${countryCode}`,
    );
  };

  useEffect(() => {
    if (phoneInputRef.current) {
      phoneInputRef.current.selectCountry(countryCode.toLowerCase());
    }
  }, [countryCode]);

  return (
    <View style={styles.container}>
      <PhoneInput
        initialCountry={countryCode.toLowerCase()}
        ref={phoneInputRef}
        onChangePhoneNumber={(number) => setPhoneNumber(number)}
        onPressFlag={toggleCountryPicker}
        textProps={{ placeholder: "Enter a phone number..." }}
        style={styles.phoneInput}
        textStyle={styles.phoneInputText}
      />
      <Button
        title={selectedCountry ? selectedCountry.name : "Select Country"}
        onPress={toggleCountryPicker}
        style={styles.countryButton}
      />
      {countryPickerVisible && (
        <CountryPicker
          withFilter={true}
          withFlagButton={false}
          withCountryNameButton={false}
          onSelect={onSelectCountry}
          onClose={() => setCountryPickerVisible(false)}
          visible={countryPickerVisible}
        />
      )}
      <Button title="Submit" onPress={onSubmit} style={styles.submitButton} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  phoneInput: {
    borderWidth: 1,
    borderRadius: 25,
    width: 250,
    height: 50,
    padding: 5,
    marginBottom: 20,
  },
  phoneInputText: {
    color: "#FF4500",
  },
  countryButton: {
    marginBottom: 20,
  },
  submitButton: {
    width: "100%",
  },
});
