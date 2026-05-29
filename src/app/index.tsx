import { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function App ()
{
    var [C, setC] = useState('');
    var [F, setF] = useState('');

    function calcularTemperatura()
    {
      console.log("oi")
      F = String((9 * parseFloat(C) + 160)/5);
      Alert.alert("ºF: " + F);
    }

    return (
        <View style={style.container}>
            <Text style={style.text}>Aplicativo de Temperatura</Text>
            <TextInput
                style={{width: '20%'}}
                placeholder="Digite a temperatura em Celsius"
                keyboardType="numeric"
                onChangeText={(c) => setC(c)}
            />
            <TouchableOpacity onPress={calcularTemperatura}>
              <Text>Calcular</Text>
            </TouchableOpacity>
        </View>
    );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 30,
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'blue',
  },
});