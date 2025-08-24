import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { StyleSheet, Text, View, TextInput, Button, Alert, TouchableOpacity } from "react-native";

export default function App() {
  const [arvattava, setArvattava] = useState(() => Math.floor(Math.random() * 100) + 1);
  const [arvaus, setArvaus] = useState("");
  const [viesti, setViesti] = useState("");
  const [yritykset, setYritykset] = useState(0);
  const [loppu, setLoppu] = useState(false);

  const arvauksenKasittely = () => {
    if (loppu) return;
    if (arvaus.trim() === "") {
      setViesti("Syötä luku väliltä 1-100");
      return;
    }
    const numero = Number(arvaus);
    if (isNaN(numero) || numero < 1 || numero > 100) {
      setViesti("Syötä luku väliltä 1-100");
      return;
    }
    setYritykset(yritykset + 1);
    if (numero < arvattava) {
      setViesti("Liian pieni!");
    } else if (numero > arvattava) {
      setViesti("Liian suuri!");
    } else {
      setViesti("");
      setLoppu(true);
      Alert.alert("Oikein!", `Arvauksia oli ${yritykset + 1}`);
    }
  };

  const aloitaUudelleen = () => {
    setArvattava(Math.floor(Math.random() * 100) + 1);
    setArvaus("");
    setViesti("");
    setYritykset(0);
    setLoppu(false);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.uusiPeliNappi} onPress={aloitaUudelleen}>
        <Text style={styles.uusiPeliTeksti}>Uusi peli</Text>
      </TouchableOpacity>

      <Text style={styles.aloitusTeksti}>Arvaa numero väliltä 1-100</Text>

      <TextInput style={styles.arvaus} keyboardType="number-pad" value={arvaus} onChangeText={setArvaus} editable={!loppu} placeholder="" maxLength={3} />

      <TouchableOpacity style={[styles.arvausNappi, loppu && { opacity: 0.5 }]} onPress={arvauksenKasittely} disabled={loppu}>
        <Text style={styles.arvausNappiTeksti}>Tee arvaus</Text>
      </TouchableOpacity>

      {viesti ? <Text style={styles.arvausViesti}>{viesti}</Text> : null}

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    justifyContent: "flex-start",
    padding: 16,
    paddingTop: 150,
  },
  uusiPeliNappi: {
    marginTop: 20,
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#888",
    alignItems: "center",
    marginBottom: 40,
    backgroundColor: "red",
  },
  uusiPeliTeksti: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },
  aloitusTeksti: {
    fontSize: 16,
    color: "#3333cc",
    fontWeight: "bold",
    marginBottom: 14,
  },
  arvaus: {
    borderWidth: 2,
    borderColor: "#0a6217ff",
    borderRadius: 5,
    padding: 8,
    marginVertical: 10,
    width: 150,
    textAlign: "center",
    marginBottom: 20,
  },
  arvausNappi: {
    backgroundColor: "#0a6217ff",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 5,
    marginBottom: 10,
  },
  arvausNappiTeksti: {
    color: "#fffbfbff",
    fontSize: 16,
    fontWeight: "bold",
  },
  arvausViesti: {
    marginVertical: 10,
    marginTop: 40,
    fontSize: 20,
    color: "red",
    fontWeight: "bold",
  },
});
