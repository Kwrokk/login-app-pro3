import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button, TextInput } from 'react-native-web';


export default function App() {
  const [login, setLogin] = useState("");
  const [senha, setSenha] = useState("")
  return (
    <View style={styles.container}>
      <Text style={styles.title}>VAMOS CANTOR JUNTOS!!</Text>
      <Text>Faça login para cantar comigo</Text>
      <Text>Login</Text>
      <TextInput
        style={styles.input}
        onChange={(e) => setLogin(e.target.value)}
        value={login}
      />
      <Text>Senha</Text>
      <TextInput
        style={styles.input}
        onChange={(e) => setSenha(e.target.value)}
        value={senha}
      />
      <Button
        title='press me to see feedback in console'
        onPress={() => console.log("Login=", login, ", Senha=", senha)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 30,
    fontWeight: "bold"
  },
  input: {
    borderColor: "purple",
    borderWidth: 2,
    borderRadius: 12
  }
});