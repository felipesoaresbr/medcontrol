import { View, Text, Pressable } from "react-native";
import { Link, router, useLocalSearchParams } from "expo-router";
import { Feather, Ionicons, FontAwesome5 } from "@expo/vector-icons";
import axios from "axios";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const Hub = () => {
  const [user, setUser] = useState(null);
  const { medicamentoId } = useLocalSearchParams();
  const [alarmes, setAlarmes] = useState([]);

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

    const getAlarmes = async () => {
      try {
        const response = await axios.get(
          `http://10.10.10.23:8998/medicamentos/${medicamentoId}/alarmes`
        );

        // ⚙️ A API agora retorna { message, data }
        if (!response.data.data || response.data.data.length === 0) {
          console.log("Nenhum alarme cadastrado");
          setAlarmes([]); // limpa estado
          return;
        }

        setAlarmes(response.data.data); // pega array de alarmes
        console.log("Alarmes carregados:", response.data.data);
      } catch (e) {
        if (e.response && e.response.status === 404) {
          console.log("Nenhum alarme encontrado para este medicamento.");
          setAlarmes([]); // apenas limpa o estado, sem erro
        } else {
          console.log("Erro ao buscar alarmes:", e.message);
        }
      }
    };

    getAlarmes();
  }, [user]);

  const deleteAlarme = async (id) => {
    try {
      const response = await axios.delete(`http://10.10.10.23:8998/alarmes/${id}`);

      if(response.data.message === "Success") {
        console.log("Alarme deletado com sucesso");
      }
    } catch (e) {
      console.log("Erro ao deletar alarme", e)
    }
  }


  return (
    <View className="items-center p-8 mt-5">
      <View className="w-full mb-4">
        <Link href="/hub">
          <Ionicons name="arrow-back" size={36} color="#166534" />
        </Link>
      </View>

      <Link href={{ pathname: "/newalarm", params: { medicamentoId: medicamentoId } }} className="w-full mt-3 ">
        <View className="flex flex-row items-center gap-2 text-lg bg-green-700 text-white font-semibold w-full justify-between rounded py-2 px-3">
          <Text className="text-white">Novo Alarme</Text>
          <Ionicons name="alarm" size={22} color="white" />
        </View>
      </Link>

      {alarmes.map((alarme) => (
        <View
          key={alarme.id}
          className="rounded-lg p-4 shadow-md bg-white shadow-black/10 border border-gray-300 h-fit w-full mt-5"
        >
          <Text className="border-b border-green-800 uppercase mb-4 font-bold text-lg text-green-800">
            {alarme.hora}
          </Text>
          <Text className="text-green-800 text-center font-semibold text-lg">Dias:</Text>
          <View className="flex flex-row flex-wrap justify-center items-center">

            {alarme.dias_semana && alarme.dias_semana.map((dia, index) => (
              <Text
                key={index}
                className="text-green-800 font-semibold text-2xl mr-3"
              >
                {dia.charAt(0).toUpperCase() + dia.slice(1)}{/* deixa a primeira letra maiúscula */}
              </Text>
            ))}
          </View>



          <View className="flex flex-row justify-between items-center">
            <Text className="text-green-800 font-semibold text-lg">Tipo:</Text>
            <Text className="text-green-800 font-semibold text-lg">
              {alarme.tipo}
            </Text>
          </View>
          <View className="flex flex-row justify-between items-center">
            <Text className="text-green-800 font-semibold text-lg">Quantidade dose:</Text>
            <Text className="text-green-800 font-semibold text-lg">
              {alarme.quantidade_dose}
            </Text>
          </View>

          <View className="flex flex-col space-y-2">
            <Pressable 
              className="flex flex-row items-center gap-2 mt-3 text-lg bg-green-700 text-white font-semibold w-full justify-between rounded py-2 px-3"
              onPress={() => deleteAlarme(alarme.id)}
            >
              <Text className="text-white">Excluir</Text>
              <Ionicons name="trash-outline" size={22} color="white" />
            </Pressable>
          </View>
        </View>
      ))}

    </View>
  );
};

export default Hub;
