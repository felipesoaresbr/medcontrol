import { View, Text } from "react-native";
import { Link, router } from "expo-router";
import { Ionicons, FontAwesome } from "@expo/vector-icons";
import MainWrapper from "../components/layout/MainWrapper";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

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
      } finally {
        setLoading(false);
      }
    };

    getUser();
  }, []);

  if (loading) {
    return (
      <MainWrapper>
        <View className="flex-1 items-center justify-center">
          <Text className="text-lg text-red-700">Carregando perfil...</Text>
        </View>
      </MainWrapper>
    );
  }

  if (!user) {
    return (
      <MainWrapper>
        <View className="flex-1 items-center justify-center">
          <Text className="text-lg text-red-700">
            Usuário não encontrado. Faça login novamente.
          </Text>
        </View>
      </MainWrapper>
    );
  }

  return (
    <MainWrapper>
      <View className="items-center mt-10">
        <Text className="mb-5 text-4xl text-green-800 font-bold">
          {user.nome}
        </Text>

        <View className="gap-3">
          {/* Botão de gerenciar */}
          <Link
            href="/newmed"
            className="w-[280px] bg-white"
          >
            <View className="flex flex-row border border-green-500 items-center justify-between rounded-2xl p-3 w-full">
              <Text className="text-lg font-semibold tracking-wide text-green-800">Novo medicamento</Text>
              <Ionicons name="add-sharp" size={24} color="#166534" />
            </View>
          </Link>
          <Link
            href="/hub"
            className="w-[280px] bg-white"
          >
            <View className="flex flex-row border border-green-500 items-center justify-between rounded-2xl p-3 w-full">
              <Text className="text-lg font-semibold tracking-wide text-green-800">Gerenciar medicamentos</Text>
              <Ionicons name="settings-outline" size={24} color="#166534" />
            </View>
          </Link>

          {/* Botão de editar */}
          <Link
            href="/"
            className="w-[280px] bg-white"
          >
            <View className="flex flex-row border border-green-500 items-center justify-between rounded-2xl p-3 w-full">
              <Text className="text-lg font-semibold tracking-wide text-green-800">Editar perfil</Text>
              <FontAwesome name="pencil-square-o" size={24} color="#166534" />
            </View>
          </Link>
        </View>
      </View>
    </MainWrapper>
  );
};

export default Profile;
