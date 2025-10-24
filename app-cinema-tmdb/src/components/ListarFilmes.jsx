//ListarFilmes.jsx
import React from "react";
import { FlatList, View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

const ListarFilmes = ({ filmes, onSelect }) => {
  return (
    <FlatList
      data={filmes}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <TouchableOpacity onPress={() => onSelect(item.id)}>
          <View style={styles.card}>
            {item.poster_path && (
              <Image
                source={{ uri: `https://image.tmdb.org/t/p/w200${item.poster_path}` }}
                style={styles.poster}
              />
            )}
            <View style={styles.info}>
              <Text style={styles.titulo}>{item.title}</Text>
              <Text style={styles.data}>{item.release_date}</Text>
              <Text style={styles.sinopse} numberOfLines={3}>{item.overview}</Text>
            </View>
          </View>
        </TouchableOpacity>
      )}
    />
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    marginVertical: 8,
    backgroundColor: "#f8f8f8",
    borderRadius: 10,
    overflow: "hidden",
    elevation: 3,
  },
  poster: {
    width: 90,
    height: 130,
  },
  info: {
    flex: 1,
    padding: 10,
  },
  titulo: {
    fontWeight: "bold",
    fontSize: 16,
  },
  data: {
    color: "#555",
    marginVertical: 4,
  },
  sinopse: {
    fontSize: 13,
    color: "#333",
  },
});

export default ListarFilmes;
