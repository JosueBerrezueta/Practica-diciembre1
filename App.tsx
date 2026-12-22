export default function App() {
  return (
    <View>
      <Text>Agenda</Text>
      <Button title="Actividades"
        onPress={() => Alert.alert('Clases virtuales')} />
      <Button title="Recordatorios"
        onPress={() => Alert.alert('Insumo de quimica')} />
      <Button title="Clases"
        onPress={() => Alert.alert('Religion')} />
    </View>
  );
}
