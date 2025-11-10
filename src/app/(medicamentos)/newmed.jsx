import { View, TextInput, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Link, router } from "expo-router";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

const NewMed = () => {
    const [user, setUser] = useState(null);

    const [values, setValues] = useState({
        compartimento_numero: "",
        nome: "",
        quantidade_total: "",
        quantidade_atual: "",
        info_bula: "",
        usuarioId: null
    });

    useEffect(() => {
        const getUser = async () => {
            try {
                const storedUser = await AsyncStorage.getItem("user");
                if (!storedUser) {
                    router.replace("/(auth)/login");
                    return;
                }

                const parsedUser = JSON.parse(storedUser);
                setUser(parsedUser);
            } catch (e) {
                console.log("Erro ao obter usuário:", e);
            }
        };

        getUser();
    }, []);

    useEffect(() => {
        if (user) {
            setValues((prev) => ({ ...prev, usuarioId: user.id }));
        }
    }, [user]);

    const handleChangeValue = (field, value) => {
        setValues((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async () => {
        console.log("Dados enviados:");
        try {
            const response = await axios.post("http://10.10.10.23:8998/medicamentos", {
                compartimento_numero: values.compartimento_numero,
                nome: values.nome,
                quantidade_total: values.quantidade_total,
                quantidade_atual: values.quantidade_atual,
                info_bula: values.info_bula,
                usuarioId: values.usuarioId
            });

            if (response.data.message === "Success") {
                console.log("Medicamento cadastrado", response.data);
            } else {
                console.log("Medicamento não cadastrado");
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
        <View className="items-center mt-5 p-8">
            {/* Botão voltar */}
            <View className="w-full mb-10">
                <Link href="/profile">
                    <Ionicons name="arrow-back" size={36} color="#166534" />
                </Link>
            </View>

            {/* Campos normais */}
            <View className="w-full">
                <Text className="text-lg font-semibold text-green-800">Nº Compartimento</Text>
                <TextInput
                    className="border px-3 rounded border-green-500 mb-4 text-lg"
                    value={values.compartimento}
                    onChangeText={(t) => handleChangeValue("compartimento_numero", t)}
                />

                <Text className="text-lg font-semibold text-green-800">Nome</Text>
                <TextInput
                    className="border px-3 rounded border-green-500 mb-4 text-lg"
                    value={values.nome}
                    onChangeText={(t) => handleChangeValue("nome", t)}
                />

                <Text className="text-lg font-semibold text-green-800">Quantidade Total</Text>
                <TextInput
                    className="border px-3 rounded border-green-500 mb-4 text-lg"
                    keyboardType="numeric"
                    value={values.quantidade_total}
                    onChangeText={(t) => handleChangeValue("quantidade_total", t)}
                />

                <Text className="text-lg font-semibold text-green-800">Quantidade Atual</Text>
                <TextInput
                    className="border px-3 rounded border-green-500 mb-4 text-lg"
                    keyboardType="numeric"
                    value={values.quantidade_atual}
                    onChangeText={(t) => handleChangeValue("quantidade_atual", t)}
                />

                <Text className="text-lg font-semibold text-green-800">Informações Bula</Text>
                <TextInput
                    className="border px-3 rounded border-green-500 mb-8 text-lg"
                    value={values.info_bula}
                    onChangeText={(t) => handleChangeValue("info_bula", t)}
                />

                <Pressable
                    onPress={handleSubmit}
                    className="bg-green-200 py-6 flex items-center justify-center rounded-xl"
                >
                    <Text className="font-semibold uppercase tracking-wide text-green-800">
                        Cadastrar
                    </Text>
                </Pressable>
            </View>
        </View>
    );
};

export default NewMed;
