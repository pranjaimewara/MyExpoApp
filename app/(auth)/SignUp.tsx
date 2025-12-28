import { setItem } from '@/utils/storage';
import Ionicons from '@expo/vector-icons/Ionicons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function SignUp() {
    const [email, setEmail] = useState('');
    const [number, setNumber] = useState('');
    const [dob, setDob] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPass, setShowConfirmPass] = useState(false);
    const [confirmPass, setConfirmPass] = useState('');
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [selectedDate, setSelectedDate] = useState(new Date());


    const [emailError, setEmailError] = useState('');
    const [numberError, setNumberError] = useState('');
    const [dobError, setDobError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [confirmPassError, setConfirmPassError] = useState('');

    const onChangeDate = (event: any, selectedDateValue?: Date) => {
        setShowDatePicker(false);

        if (selectedDateValue) {
            setSelectedDate(selectedDateValue);
            const formattedDate = selectedDateValue.toLocaleDateString("en-GB");
            setDob(formattedDate);
            setDobError("");
        }
    };


    const handleSignUp = async () => {

        if (!email) setEmailError("Email is required");
        if (!number) setNumberError("Number is required");
        if (!dob) setDobError("DOB is required");
        if (!password) setPasswordError("Password is required");
        if (!confirmPass) setConfirmPassError("Confirm password is required");


        if (
            !email ||
            !number ||
            !dob ||
            !password ||
            !confirmPass ||
            emailError ||
            numberError ||
            dobError ||
            passwordError ||
            confirmPassError
        ) {
            return;
        }

        const userData = {
            email,
            number,
            dob,
            password,
        };
        await setItem("USER_DATA", userData);
        router.replace('/(drawer)/(tabs)/Home');
    };


    const validateInput = (field: any, value: any) => {
        switch (field) {

            case "email":
                setEmail(value);
                const emailRegex = /\S+@\S+\.\S+/;
                setEmailError(emailRegex.test(value) ? "" : "Email is invalid");
                break;

            case "number":
                setNumber(value);
                const numberRegex = /^[0-9]{4,16}$/;
                setNumberError(numberRegex.test(value) ? "" : "Number must be valid");
                break;

            case "dob":
                setDob(value);
                setDobError(value.trim() === "" ? "Dob is required" : "");
                break;

            case "password":
                setPassword(value);
                setPasswordError(value.length < 4 ? "At least 4 characters are required" : "");
                break;

            case "confirmPassword":
                setConfirmPass(value);
                setConfirmPassError(value === password ? "" : "Passwords do not match");
                break;

            default:
                break;
        }
    };


    return (
        <View style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={{ flex: 1 }}
            >
                <ScrollView
                    contentContainerStyle={{
                        flexGrow: 1,
                        justifyContent: "center",
                    }}
                    showsVerticalScrollIndicator={false}>
                    <Text style={styles.title}>Sign Up</Text>

                    <TextInput
                        placeholder="Enter email"
                        placeholderTextColor={'gray'}
                        style={styles.input}
                        value={email}
                        onChangeText={(val) => validateInput("email", val)}
                    />
                    <Text style={styles.error}>{emailError}</Text>
                    <TextInput
                        placeholder="Enter number"
                        placeholderTextColor={'gray'}
                        keyboardType='number-pad'
                        style={styles.input}
                        value={number}
                        onChangeText={(val) => validateInput("number", val)}
                    />
                    <Text style={styles.error}>{numberError}</Text>
                    <View style={[styles.inputWrapper,]}>
                        <TouchableOpacity style={{ flex: 1 }} onPress={() => setShowDatePicker(true)}>
                            <TextInput
                                placeholder="Select DOB"
                                placeholderTextColor="gray"
                                style={[styles.input, { borderWidth: 0, paddingLeft: 5, marginTop: 0 }]}
                                value={dob}
                                editable={false}
                                pointerEvents="none"
                            />
                        </TouchableOpacity>
                        <TouchableOpacity hitSlop={20} onPress={() => setShowDatePicker(true)}>
                            <Ionicons name="calendar" size={24} color="gray" />
                        </TouchableOpacity>

                    </View>
                    <Text style={styles.error}>{dobError}</Text>

                    <View style={styles.inputWrapper}>
                        <TextInput
                            placeholder="Enter password"
                            placeholderTextColor={'gray'}
                            secureTextEntry={!showPassword}
                            style={[styles.input, { borderWidth: 0, flex: 1, paddingLeft: 5 }]}
                            value={password}
                            onChangeText={(val) => validateInput("password", val)}
                        />
                        <TouchableOpacity hitSlop={30} onPress={() => setShowPassword(!showPassword)}>
                            <Ionicons
                                name={showPassword ? "eye" : "eye-off"}
                                size={24}
                                color="gray"
                            />
                        </TouchableOpacity>
                    </View>
                    <Text style={styles.error}>{passwordError}</Text>
                    <View style={styles.inputWrapper}>
                        <TextInput
                            placeholder="Enter confirm password"
                            placeholderTextColor={'gray'}
                            secureTextEntry={!showConfirmPass}
                            style={[styles.input, { borderWidth: 0, flex: 1, paddingLeft: 5 }]}
                            value={confirmPass}
                            onChangeText={(val) => validateInput("confirmPassword", val)}
                        />
                        <TouchableOpacity onPress={() => setShowConfirmPass(!showConfirmPass)}>
                            <Ionicons
                                name={showConfirmPass ? "eye" : "eye-off"}
                                size={24}
                                color="gray"
                            />
                        </TouchableOpacity>
                    </View>
                    <Text style={styles.error}>{confirmPassError}</Text>


                    <TouchableOpacity style={styles.button} onPress={handleSignUp}>
                        <Text style={styles.buttonText}>Sign Up</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={{ alignSelf: 'flex-end', marginTop: 15 }}
                        onPress={() => router.push('/(auth)/Login')}>
                        <Text>
                            Already have an account? <Text style={{ color: 'blue', fontWeight: 'bold' }}>
                                Login
                            </Text>
                        </Text>
                    </TouchableOpacity>
                </ScrollView>
            </KeyboardAvoidingView>

            {showDatePicker && (
                <DateTimePicker
                    value={selectedDate}
                    mode="date"
                    display="default"
                    onChange={onChangeDate}
                    maximumDate={new Date()}
                />
            )}

        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#fff', },
    title: { fontSize: 28, textAlign: 'center', marginBottom: 30, fontWeight: 'bold' },
    input: {
        borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 15, marginTop: 5, color: '#000'
    },
    button: {
        backgroundColor: '#007AFF', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 10
    },
    buttonText: { color: '#fff', fontSize: 18, fontWeight: '600' },
    error: {
        color: "red",
        fontSize: 12,
        height: 15,
    },
    inputWrapper: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        paddingHorizontal: 10,
        marginTop: 5,
    }
});
