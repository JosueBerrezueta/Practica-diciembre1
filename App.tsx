import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Unidad Educativa Tecnico Salesiano</Text>
      <Text>Bienvenido</Text>
      <Button title="Oferta"
        onPress={() => Alert.alert('oferta academica')} />
      <Button title="Horarios"
        onPress={() => Alert.alert('horarios de clases')} />
      <Button title="Contacto"
        onPress={() => Alert.alert('contactos')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1B2E1E',
    alignItems: 'center',
    padding: 26,
  },
});
