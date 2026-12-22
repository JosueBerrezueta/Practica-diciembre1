import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View>
        <Text>MI PERFIL</Text>
        <Text>Nombre:Josue Berrezueta</Text>
        <Text>Curso: Segundo E1</Text>
        <Text>Especialidad: Desarrollo de Software</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#0F2942',
    justifyContent: 'flex-start',
    padding: 28,
  },
});
