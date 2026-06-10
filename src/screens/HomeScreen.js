import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Button, Image } from 'react-native';

const initialCollection = [
  { id: '1', name: 'Porsche 911 GT3 RS', brand: 'Hot Wheels', year: 2023, isRare: true },
  { id: '2', name: 'Ford Mustang Boss 302', brand: 'Matchbox', year: 1970, isRare: false },
  { id: '3', name: 'Nissan Skyline GT-R R34', brand: 'Hot Wheels', year: 2002, isRare: true },
];

export default function HomeScreen({ navigation, route }) {
  const [collection, setCollection] = useState(initialCollection);

  useEffect(() => {
    if (route.params?.newCar) {
      setCollection(prev => [...prev, route.params.newCar]);
    }
  }, [route.params?.newCar]);

  const renderItem = ({ item }) => (
    <View style={styles.itemContainer}>
      <View style={styles.itemDetails}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemBrand}>{item.brand} - {item.year}</Text>
      </View>
      {item.isRare && <Text style={styles.rareBadge}>RARE</Text>}
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={collection}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={<Text style={styles.emptyText}>Your collection is empty. Start scanning!</Text>}
      />
      <View style={styles.buttonContainer}>
        <Button
          title="Scan New Car"
          onPress={() => navigation.navigate('Scanner')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  listContainer: {
    padding: 16,
  },
  itemContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  itemBrand: {
    fontSize: 14,
    color: '#666',
  },
  rareBadge: {
    backgroundColor: '#ffd700',
    color: '#000',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    fontSize: 12,
    fontWeight: 'bold',
    overflow: 'hidden',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: '#666',
  },
  buttonContainer: {
    padding: 16,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderColor: '#eee',
  },
});
