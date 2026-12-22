import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Agenda</Text>
      <Button title="Actividades"
        onPress={() => Alert.alert('insumo hoy')} />
      <Button title="Recordatorios"
        onPress={() => Alert.alert('presentar maqueta')} />
      <Button title="Clases"
        onPress={() => Alert.alert('religion')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#331E18',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
});
