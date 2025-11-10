import { View, Text, TextInput, Pressable } from "react-native";
import { Link, router } from "expo-router";
import AuthWrapper from "../../components/layout/AuthWrapper";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { useState } from "react";
import "../../styles/global.css";

const Login = () => {
    const [values, setValues] = useState({
        email: "",
        senha: "",
    });

    const [errorMessage, setErrorMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (field, value) => {
        setValues((prev) => ({
            ...prev,
            [field]: value,
        }));
        setErrorMessage("");
    };

    const handleSubmit = async () => {
        console.log("Botão pressionado!");
        setErrorMessage("");
        setLoading(true);

        try {
            const apiUrl = "http://10.10.10.23:8998/usuarios/login";

            const response = await axios.post(apiUrl, {
                email: values.email.trim(),
                senha: values.senha.trim(),
            });

            console.log("Resposta da API:", response.data);

            if (response.data.message === "Success") {
                await AsyncStorage.setItem(
                    "user",
                    JSON.stringify(response.data.usuario)
                );
                console.log("Login OK:", response.data.usuario);

                // 👇 aqui ajusta o caminho certo do seu index (que é o Home)
                router.replace("/");
            } else {
                setErrorMessage("Usuário ou senha incorretos.");
            }
        } catch (error) {
            console.log("Erro completo:", JSON.stringify(error, null, 2));

            if (error.response) {
                setErrorMessage(error.response.data.error || "Erro ao fazer login.");
            } else if (error.request) {
                setErrorMessage(
                    "Não foi possível conectar ao servidor. Verifique sua conexão."
                );
            } else {
                setErrorMessage("Ocorreu um erro inesperado. Tente novamente.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthWrapper>
            <View className="bg-white flex-1 rounded-t-4xl p-10 shadow-lg shadow-black/40">
                <Text className="text-center text-4xl p-2 text-green-800 font-black tracking-wider mb-10">
                    Bem-Vindo!
                </Text>

                <View>
                    <Text className="text-lg font-semibold text-green-800">E-mail</Text>
                    <TextInput
                        className="border-b border-green-500 pb-1 mt-2 mb-4 outline-0 text-lg"
                        value={values.email}
                        onChangeText={(text) => handleChange("email", text)}
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />

                    <Text className="text-lg font-semibold text-red-900">Senha</Text>
                    <TextInput
                        className="border-b border-green-500 pb-1 mt-2 outline-0 text-lg"
                        value={values.senha}
                        onChangeText={(text) => handleChange("senha", text)}
                        secureTextEntry={true}
                    />

                    {errorMessage ? (
                        <Text className="text-center text-green-500 mt-4 font-medium">
                            {errorMessage}
                        </Text>
                    ) : null}

                    <Pressable
                        onPress={handleSubmit}
                        disabled={loading}
                        className={`${loading ? "bg-green-300" : "bg-green-200"
                            } py-4 flex items-center justify-center font-semibold rounded-xl mt-6`}
                    >
                        <Text className="font-semibold uppercase tracking-wide text-green-800">
                            {loading ? "Entrando..." : "Acessar"}
                        </Text>
                    </Pressable>

                    <Text className="text-center mt-2 text-lg">Não possui cadastro?</Text>
                    <Link
                        className="text-lg text-center text-green-800 font-semibold"
                        href="register"
                    >
                        Cadastre-se aqui
                    </Link>
                </View>
            </View>
        </AuthWrapper>
    );
};

export default Login;
