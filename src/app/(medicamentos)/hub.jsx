import { View, Text } from "react-native";
import { Link, router } from "expo-router";
import { Feather, Ionicons, FontAwesome5 } from "@expo/vector-icons";
import axios from "axios";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const Hub = () => {
  const [user, setUser] = useState(null);
  const [medicamentos, setMedicamentos] = useState([]);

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
    if (!user) return; // espera o user carregar

    const getMedicamentos = async () => {
      try {
        const response = await axios.get(`http://10.10.10.23:8998/medicamentos/usuario/${user.id}`);

        if (!response.data || response.data.length === 0) {
          console.log("Nenhum medicamento cadastrado");
          return;
        }
        setMedicamentos(response.data);
      } catch (e) {
        console.log("Erro ao buscar medicamentos", e);
      }
    };

    getMedicamentos();
  }, [user]);

  return (
    <View className="items-center p-8 mt-5">
      <View className="w-full mb-4">
        <Link href="/profile">
          <Ionicons name="arrow-back" size={36} color="#166534" />
        </Link>
      </View>

      {medicamentos.map((medicamento) => (
        <View
          key={medicamento.id}
          className="rounded-lg p-4 shadow-md bg-white shadow-black/10 border border-gray-300 h-fit w-full mt-5"
        >
          <Text className="border-b border-green-800 uppercase mb-4 font-bold text-lg text-green-800">
            {medicamento.nome}
          </Text>

          <View className="flex flex-row justify-between items-center">
            <Text className="text-green-800 font-semibold text-lg">Compartimento:</Text>
            <Text className="text-green-800 font-semibold text-lg">
              {medicamento.compartimento_numero}
            </Text>
          </View>

          <View className="flex flex-row justify-between items-center">
            <Text className="text-lg font-semibold text-green-800">Quantidade atual:</Text>
            <Text className="text-lg font-semibold text-green-800">
              {medicamento.quantidade_atual}
            </Text>
          </View>

          <View className="flex flex-col space-y-2">
            <Link href={{ pathname: "/alarm_hub", params: { medicamentoId: medicamento.id } }} className="w-full mt-3 ">
              <View className="flex flex-row items-center gap-2 text-lg bg-green-700 text-white font-semibold w-full justify-between rounded-lg py-2 px-3">
                <Text className="text-white">Gerenciar Alarmes</Text>
                <Ionicons name="alarm" size={22} color="white" />
              </View>
            </Link>

            <View className="flex flex-row items-center gap-2 mt-3 text-lg bg-green-700 text-white font-semibold w-full justify-between rounded py-2 px-3">
              <Text className="text-white">Excluir</Text>
              <Ionicons name="trash-outline" size={22} color="white" />
            </View>
          </View>
        </View>
      ))}
    </View>
  );
};

export default Hub;
