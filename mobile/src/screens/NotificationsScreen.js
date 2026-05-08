import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, RefreshControl } from 'react-native';
import api from '../services/api';

export default function NotificationsScreen() {
    const [notifications, setNotifications] = useState([]);
    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {
        fetchNotifications();
        // In a real app, use WebSockets or Polling
        const interval = setInterval(fetchNotifications, 10000);
        return () => clearInterval(interval);
    }, []);

    const fetchNotifications = async () => {
        setRefreshing(true);
        try {
            const response = await api.get('/notifications');
            setNotifications(response.data);
        } catch (error) {
            console.error(error);
        } finally {
            setRefreshing(false);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Notificaciones</Text>
            <FlatList
                data={notifications}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={fetchNotifications} />}
                keyExtractor={item => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={[styles.item, !item.read && styles.unread]}>
                        <Text style={styles.title}>{item.title}</Text>
                        <Text>{item.message}</Text>
                        <Text style={styles.date}>{new Date(item.createdAt).toLocaleString()}</Text>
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
        padding: 15,
        borderBottomWidth: 1,
        borderColor: '#eee',
        backgroundColor: '#fff',
    },
    unread: {
        backgroundColor: '#e6f7ff',
    },
    title: { fontWeight: 'bold', marginBottom: 5 },
    date: { fontSize: 10, color: '#666', marginTop: 5 },
});
