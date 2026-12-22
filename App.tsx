import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Presiona el botón para recibir un saludo</Text>
      <Button
        title="SALUDAR"
        onPress={() => Alert.alert('¡Hola!', 'Bienvenido a mi aplicación')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#132A2E',
    alignItems: 'center',
    padding: 20,
  },
});
