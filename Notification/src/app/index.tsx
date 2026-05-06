import {
  Text,
  View,
  StyleSheet,
  ScrollView,
  Button,
  Alert,
} from "react-native";
import { useNotification } from "../component/NotificationContext";
import { useEffect } from "react";

export default function Index() {
  const { showNotification } = useNotification();

  const handleShowNotification = () => {
    showNotification({
      title: "Randevun yaklaşıyor.",
      message: "8. Hafta kontrolü 30 dakika sonra.",
      duration: 0,
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Ana Sayfa</Text>
      <Button title="Bildirim Göster" onPress={handleShowNotification} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 100,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
});
