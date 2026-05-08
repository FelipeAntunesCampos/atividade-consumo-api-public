import React, { useState } from 'react'; // Adicionei o React aqui
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Alert,
} from 'react-native';

export default function App() {
  const [busca, setBusca] = useState('');
  const [livros, setLivros] = useState([]); 
  const [loading, setLoading] = useState(false);

  async function buscarLivros() {
    if (busca.length < 3) {
      Alert.alert('Aviso', 'Digite pelo menos 3 letras para buscar.');
      return;
    }

    setLivros([]);
    setLoading(true);

    try {
      const resposta = await fetch(`https://openlibrary.org/search.json?title=${busca}`);
      const dados = await resposta.json();

      if (!dados.docs || dados.docs.length === 0) {
        Alert.alert('Aviso', 'Nenhum livro encontrado.');
        return;
      }
      
      setLivros(dados.docs); 
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível estabelecer conexão com o servidor.');
    } finally {
      setLoading(false);    
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Buscar Livros</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o nome do livro"
        value={busca}
        onChangeText={setBusca}
      />

      <TouchableOpacity style={styles.button} onPress={buscarLivros}>
        <Text style={styles.buttonText}>Buscar Livro</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" color="#51518f" style={{ marginTop: 24}} />}

      {livros.length > 0 && !loading && (
        <View style={styles.resultado}>
          <Text style={styles.item}>Título: {livros[0].title}</Text>
          <Text style={styles.item}>Autor: {livros[0].author_name?.[0] || 'N/A'}</Text>
          <Text style={styles.item}>Ano: {livros[0].first_publish_year}</Text>
        </View>   
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 40, backgroundColor: '#fff' },
  titulo: { fontSize: 25, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 5, padding: 10, marginBottom: 10 },
  button: { backgroundColor: '#6666a0', padding: 15, borderRadius: 5, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  resultado: { marginTop: 30, padding: 15, backgroundColor: '#707070', borderRadius: 5 },
  item: { fontSize: 18, marginBottom: 5 }
});