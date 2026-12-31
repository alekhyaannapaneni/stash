import 'react-native-url-polyfill/auto';

import { createClient, processLock } from '@supabase/supabase-js';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
    throw new Error('Missing Supabase environment variables.');
}

const nativeStorage = {
    getItem: (key: string) =>
        SecureStore.getItemAsync(key),

    setItem: (key: string, value: string) =>
        SecureStore.setItemAsync(key, value),

    removeItem: (key: string) =>
        SecureStore.deleteItemAsync(key),
};

export const supabase = createClient(
    supabaseUrl,
    supabaseKey,
    {
        auth: {
            ...(Platform.OS !== 'web'
                ? { storage: nativeStorage }
                : {}),

            autoRefreshToken: true,
            persistSession: true,
            detectSessionInUrl: false,
            lock: processLock,
        },
    }
);