import { fontFamilies, getInterFontFamily, getRobotoFontFamily } from '@/constants/fonts';
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = () => {
        router.replace('/(drawer)/(tabs)/Home');
    };

    return (
            <View style={styles.container}>
                <Text style={styles.title}>Login</Text>

                <TextInput
                    placeholder="Email"
                    placeholderTextColor={'gray'}
                    style={styles.input}
                    value={email}
                    onChangeText={setEmail}
                />

                <TextInput
                    placeholder="Password"
                    placeholderTextColor={'gray'}
                    secureTextEntry
                    style={styles.input}
                    value={password}
                    onChangeText={setPassword}
                />

                <TouchableOpacity style={styles.button} onPress={handleLogin}>
                    <Text style={styles.buttonText}>Login</Text>
                </TouchableOpacity>
                <TouchableOpacity style={{ alignSelf: 'flex-end', marginTop: 15 }}
                    onPress={() => router.push('/(auth)/SignUp')}>
                    <Text>
                        Don't have an account? <Text style={{ color: 'blue', fontWeight: 'bold' }}>
                            Sign Up
                        </Text>



                    </Text>
                </TouchableOpacity>
                <Text style={{ fontFamily: getInterFontFamily('semiBold'), fontSize: 18 }}>
                    Inter SemiBold
                </Text>
                <Text style={{ fontFamily: getRobotoFontFamily('regular'), fontSize: 16 }}>
                    Roboto Regular
                </Text>
                <Text style={{ fontFamily: fontFamilies.OpenSansBold, fontSize: 16 }}>
                    OpenSans Bold
                </Text>
                <Text style={{ fontFamily: fontFamilies.WorkSansMedium, fontSize: 16 }}>
                    WorkSans Medium
                </Text>
            </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', padding: 20, },
    title: {
        fontSize: 28, textAlign: 'center', marginBottom: 30, fontFamily: getInterFontFamily('bold'),
    },
    input: {
        borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 15, marginBottom: 15,
    },
    button: {
        backgroundColor: '#007AFF', padding: 15, borderRadius: 8, alignItems: 'center'
    },
    buttonText: { color: '#fff', fontSize: 18, fontWeight: '600' }
});
