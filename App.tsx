import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Bienvenidos a mi app</Text>
      <Text style={styles.subtitulo}>Estoy aprendiendo React Native</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121826',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  }
