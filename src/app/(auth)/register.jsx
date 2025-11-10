import { View, Text, TextInput, Pressable } from "react-native";
import { Link } from "expo-router";
import AuthWrapper from "../../components/layout/AuthWrapper";
import axios from "axios";
import { useState } from "react";
import "../../styles/global.css";
const Register = () => {
    const [values, setValues] = useState({
        nome: "",
        email: "",
        password: ""
    });

    const handleChange = (field, value) => {
        setValues((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleSubmit = async () => {
        try {
            const response = await axios.post("http://10.10.10.23:8998/usuarios/register", {
                nome: values.nome,
                email: values.email,
                senha: values.password
            });

            if (response.data.message === "Success") {
                console.log("Usuário cadastrado", response.data);
            } else {
                console.log("Usuário não cadastrado");
            }
        } catch (error) {
            if (error.response) {
                console.log("Erro da API:", error.response.data);
            } else {
                console.log("Erro de conexão:", error.message);
            }
        }
    };


    return (
        <AuthWrapper>
            <View className="bg-white flex-1 rounded-t-4xl p-10 shadow-lg shadow-black/40">
                <Text className="text-center text-4xl p-2 text-green-800 font-black tracking-wider mb-10">Cadastro</Text>
                <View>
                    <Text className="text-lg font-semibold text-green-800">Nome</Text>
                    <TextInput
                        className="border-b border-green-500 pb-1 mt-2 mb-4 outline-0 text-lg"
                        onChangeText={(text) => handleChange("nome", text)}
                    />
                    <Text className="text-lg font-semibold text-red-900">E-mail</Text>
                    <TextInput
                        className="border-b border-green-500 pb-1 mt-2 mb-4 outline-0 text-lg"
                        onChangeText={(text) => handleChange("email", text)}
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />
                    <Text className="text-lg font-semibold text-green-800">Senha</Text>
                    <TextInput
                        className="border-b border-green-500 pb-1 mt-2 outline-0 text-lg"
                        onChangeText={(text) => handleChange("password", text)}
                        secureTextEntry={true}
                    />

                    <Pressable
                        className="bg-green-200 py-4 flex items-center justify-center font-semibold rounded-xl mt-6"
                        onPress={handleSubmit}
                    >
                        <Text className="font-semibold uppercase tracking-wide text-green-800">
                            Acessar
                        </Text>
                    </Pressable>
                    <Text
                        className="text-center mt-2 text-lg"
                    >
                        Já possui cadastro?
                    </Text>
                    <Link
                        className="text-lg text-center text-green-800 font-semibold"
                        href="/login"
                    >
                        Acesse aqui!
                    </Link>
                </View>
            </View>


        </AuthWrapper>

    )
}
export default Register;