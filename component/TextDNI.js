import  { Component } from "react";
import { StyleSheet, View, Text, TextInput } from "react-native";

export default class TextDNI extends Component {
  constructor(props) {
    super(props);
    this.state = {
      dni: "",
      letra: "",
    };

    this.letrasNIF = ["T", "R", "W", "A", "G", "M", "Y", "F", "P", "D",
      "X", "B", "N", "J", "Z", "S", "Q", "V", "H", "L", "C", "K", "E"];
  }

  handleDniChange = (texto) => {
   

    let nuevaLetra = "";
    if (texto.length === 8) {
      const resto = texto % 23;
      nuevaLetra = this.letrasNIF[resto];
    }

    this.setState({
      dni: texto,
      letra: nuevaLetra,
    });
  };

  render() {
    const { dni, letra } = this.state;

    return (
      
        <View style={styles.content}>
          {/* Títulos */}
          <Text style={{ fontSize: 36, color: "green" }}>
            Calculador Letra NIF
          </Text>

          <Text style={{ fontSize: 20, color: "purple", marginTop: 50 }}>
            App para calcular la letra del NIF:
          </Text>

          {/* Campo NIF + Texto Letra */}
          <View style={styles.filaPrincipal}>
            {/* Input con placeholder "NIF" subrayado rojo */}
            <TextInput
              style={styles.inputNIF}
              placeholder="NIF"
              placeholderTextColor="red"
              underlineColorAndroid="red"
              inputMode='numeric'
              keyboardType='numeric'
              maxLength={8}
              value={dni}
              onChangeText={this.handleDniChange}
            />

            {/* Texto con la letra */}
            <Text
              style={[
                styles.textoLetra,
                dni.length === 8 ? styles.letraVerde : styles.letraAzul,
              ]}
            >
              {dni.length === 8 ? letra : "LETRA"}
            </Text>
          </View>
        </View>
      
    );
  }
}

const styles = StyleSheet.create({
  
  content: {
    flex: 1,
    marginTop: 100,
    alignItems: 'center',
  },

  filaPrincipal: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 50,
  },
  inputNIF: {
    width: 120,
    color:'red',
    fontSize: 24,
    padding: 8,
    textAlign: 'left',
    marginRight: 20,
  },
  textoLetra: {
    fontSize: 24,
    fontWeight: "bold",
    width: 100,
    textAlign: "center",
    textDecorationLine: "underline",
    textDecorationColor: "blue",
  },
  letraVerde: {
    color: "green",
  },
  letraAzul: {
    color: "blue",
  },
});
