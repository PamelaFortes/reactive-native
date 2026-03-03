import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Login() {
    return (
        <View>
            <Text>Área restrita</Text>
            <TextInput />
            <TextInput />
            <TouchableOpacity>
                <Text>Login</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({

})