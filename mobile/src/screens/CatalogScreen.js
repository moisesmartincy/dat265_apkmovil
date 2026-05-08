import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Button, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import api from '../services/api';

export default function CatalogScreen() {
    const [products, setProducts] = useState([]);
    const [cart, setCart] = useState({}); // { productId: quantity }
    const [total, setTotal] = useState(0);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await api.get('/products');
            setProducts(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    const addToCart = (product) => {
        setCart(prev => {
            const newQuantity = (prev[product.id] || 0) + 1;
            return { ...prev, [product.id]: newQuantity };
        });
        setTotal(prev => prev + parseFloat(product.price));
    };

    const checkout = async () => {
        if (Object.keys(cart).length === 0) return;

        const items = Object.keys(cart).map(pid => ({
            productId: pid,
            quantity: cart[pid]
        }));

        try {
            // Hardcoded customerId for demo
            await api.post('/sales', {
                customerId: 1,
                items,
                total
            });
            Alert.alert('Success', 'Venta registrada!');
            setCart({});
            setTotal(0);
            fetchProducts(); // Refresh stock
        } catch (error) {
            Alert.alert('Error', error.response?.data?.error || 'Checkout failed');
        }
    };

    const renderItem = ({ item }) => (
        <View style={styles.item}>
            <View>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text>Price: ${item.price}</Text>
                <Text>Stock: {item.stock}</Text>
            </View>
            <Button title="Add" onPress={() => addToCart(item)} disabled={item.stock <= 0} />
        </View>
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={products}
                keyExtractor={item => item.id.toString()}
                renderItem={renderItem}
            />
            <View style={styles.footer}>
                <Text style={styles.total}>Total: ${total.toFixed(2)}</Text>
                <Button title="Checkout" onPress={checkout} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 10 },
    item: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 15,
        borderBottomWidth: 1,
        borderColor: '#eee',
        alignItems: 'center',
    },
    itemName: { fontSize: 16, fontWeight: 'bold' },
    footer: {
        padding: 20,
        borderTopWidth: 1,
        borderColor: '#ccc',
        alignItems: 'center',
    },
    total: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
});
