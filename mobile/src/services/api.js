import axios from 'axios';
import { Platform } from 'react-native';

// For Android Emulator use 10.0.2.2, for iOS/Web use localhost
// If testing on real device, replace with your machine's IP
const API_URL = Platform.OS === 'android' ? 'http://192.168.26.2:3000/api' : 'http://localhost:3000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export default api;
