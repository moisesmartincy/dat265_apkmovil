import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, RefreshControl } from 'react-native';
import api from '../services/api';

export default function InventoryScreen() {
    const [products, setProducts] = useState([]);
    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {
        fetchInventory();
    }, []);

    const fetchInventory = async () => {
        setRefreshing(true);
        try {
            const response = await api.get('/products');
            setProducts(response.data);
        } catch (error) {
            console.error(error);
        } finally {
            setRefreshing(false);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Inventario</Text>
            <FlatList
                data={products}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={fetchInventory} />}
                keyExtractor={item => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.item}>
                        <View>
                            <Text style={styles.name}>{item.name}</Text>
                            <Text>Min Stock: {item.minStock}</Text>
                        </View>
                        <Text style={[styles.stock, item.stock <= item.minStock && styles.lowStock]}>
                            {item.stock}
                        </Text>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 10 },
    header: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
    item: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 15,
        borderBottomWidth: 1,
        borderColor: '#eee',
        alignItems: 'center',
    },
    name: { fontWeight: 'bold' },
    stock: { fontSize: 18, fontWeight: 'bold' },
    lowStock: { color: 'red' },
});
