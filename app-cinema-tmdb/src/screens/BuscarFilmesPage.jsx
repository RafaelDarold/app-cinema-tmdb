import React, { useState } from "react";
import { View, TextInput, Button, ActivityIndicator, Text, StyleSheet } from "react-native";
import { buscarFilmes } from "../services/api";
import ListarFilmes from "../components/ListarFilmes";

const BuscarFilmesPage = ({ navigation }) => {
  const [query, setQuery] = useState("");
  const [filmes, setFilmes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");

  const handleBuscar = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setErro("");
    try {
      const resultados = await buscarFilmes(query);
      setFilmes(resultados);
    } catch (err) {
      setErro("Erro ao buscar filmes.");
    } finally {
      setLoading(false);
    }
  };

  const handleSelecionarFilme = (id) => {
    navigation.navigate("Detalhes", { id });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Buscar Filmes 🎬</Text>
      <TextInput
        placeholder="Digite o nome do filme..."
        value={query}
        onChangeText={setQuery}
        style={styles.input}
      />
      <Button title="Buscar" onPress={handleBuscar} color="#007AFF" />

      {loading && <ActivityIndicator size="large" color="blue" style={{ marginTop: 20 }} />}
      {erro ? <Text style={styles.erro}>{erro}</Text> : null}

      <ListarFilmes filmes={filmes} onSelect={handleSelecionarFilme} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  erro: {
    color: "red",
    marginTop: 10,
  },
});

export default BuscarFilmesPage;
