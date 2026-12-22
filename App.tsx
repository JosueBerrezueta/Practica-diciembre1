export default function App() {
  return (
    <View>
      <Text>Unidad Educativa Tecnico Salesiano</Text>
      <Text>Bienvenido</Text>
      <Button title="Oferta "
        onPress={() => Alert.alert('oferta academica')} />
      <Button title="Horarios"
        onPress={() => Alert.alert('horarios de clases')} />
      <Button title="Contacto"
        onPress={() => Alert.alert('contactos')} />
    </View>
  );
}
