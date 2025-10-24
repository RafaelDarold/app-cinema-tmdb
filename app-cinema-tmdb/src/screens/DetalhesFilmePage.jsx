import React, { useEffect, useState } from "react";
import { View, Text, Image, ScrollView, ActivityIndicator, StyleSheet } from "react-native";
import { detalhesFilme } from "../services/api";

const DetalhesFilmePage = ({ route }) => {
  const { id } = route.params;
  const [filme, setFilme] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const carregar = async () => {
      try {
        const data = await detalhesFilme(id);
        setFilme(data);
      } catch (error) {
        console.log("Erro ao carregar detalhes:", error);
      } finally {
        setLoading(false);
      }
    };
    carregar();
  }, [id]);

  if (loading) return <ActivityIndicator size="large" color="blue" style={{ flex: 1 }} />;
  if (!filme) return <Text>Filme não encontrado.</Text>;

  return (
    <ScrollView style={styles.container}>
      {filme.poster_path && (
        <Image
          source={{ uri: `https://image.tmdb.org/t/p/w500${filme.poster_path}` }}
          style={styles.poster}
        />
      )}
      <Text style={styles.titulo}>{filme.title}</Text>
      <Text style={styles.avaliacao}>⭐ {filme.vote_average}/10</Text>
      <Text style={styles.descricao}>{filme.overview}</Text>
      <Text style={styles.data}>Lançamento: {filme.release_date}</Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#fff",
  },
  poster: {
    width: "100%",
    height: 400,
    borderRadius: 10,
  },
  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    marginTop: 15,
  },
  avaliacao: {
    marginVertical: 8,
    fontSize: 18,
  },
  descricao: {
    fontSize: 15,
    marginTop: 10,
    color: "#333",
  },
  data: {
    fontStyle: "italic",
    marginTop: 15,
  },
});

export default DetalhesFilmePage;
