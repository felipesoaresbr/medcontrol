import { View, Text } from "react-native";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import MainWrapper from "../components/layout/MainWrapper";
import AlarmeContainer from "../components/AlarmeContainer";
import axios from "axios";
import { useBluetooth } from "../contexts/BluetoothContext";

export default function Home() {
  const context = useBluetooth();
  const { btStatus } = context;

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [alarmes, setAlarmes] = useState([]);
  const [emptyMessage, setMessage] = useState(false);

  // 🔹 Busca usuário salvo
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

  // 🔹 Busca alarmes do usuário
  useEffect(() => {
    if (!user) return;

    const getAlarmes = async () => {
      try {
        const response = await axios.get(
          `http://10.10.10.23:8998/alarmes/usuario/${user.id}`
        );
        setAlarmes(response.data.data);
        setMessage(false);
      } catch (e) {
        if (e.response && e.response.status === 404) {
          console.log("Nenhum alarme cadastrado");
          setMessage("Nenhum alarme cadastrado");
        } else {
          console.log("Erro ao buscar alarmes:", e);
          setMessage("Erro ao buscar alarmes");
        }
      }
    };
    getAlarmes();
  }, [user]);

  // 🧠 Função: verifica se o alarme ocorre nas próximas 24h
  const isProximo24h = (alarme) => {
    if (!alarme.hora) return false;

    const agora = new Date();
    const [h, m] = alarme.hora.split(":").map(Number);
    const diasSemana = ["dom", "seg", "ter", "qua", "qui", "sex", "sab"];

    // cria data do alarme
    const horarioAlarme = new Date(agora);
    horarioAlarme.setHours(h, m, 0, 0);

    // se o horário já passou hoje → adiciona 1 dia
    if (horarioAlarme <= agora) {
      horarioAlarme.setDate(horarioAlarme.getDate() + 1);
    }

    // diferença em horas
    const diffHoras = (horarioAlarme - agora) / 1000 / 60 / 60;
    if (diffHoras > 24) return false;

    // normaliza dias (remove acentos, pega 3 letras)
    const normalizar = (dia) =>
      dia
        .substring(0, 3)
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

    // se não houver dias definidos → aceita
    if (!alarme.dias_semana || !Array.isArray(alarme.dias_semana))
      return true;

    const diaAlarme = diasSemana[horarioAlarme.getDay()];
    const diasNormalizados = alarme.dias_semana.map(normalizar);
    const diaAlarmeNorm = normalizar(diaAlarme);

    const diaValido = diasNormalizados.includes(diaAlarmeNorm);

    console.log("🔎 Checando alarme:", {
      nome: alarme?.medicamento?.nome,
      hora: alarme.hora,
      dias_semana: alarme.dias_semana,
      diffHoras: diffHoras.toFixed(2),
      diaAlarmeNorm,
      diaValido,
    });

    return diaValido;
  };

  // 🔹 Filtra alarmes nas próximas 24h
  const proximosAlarmes = alarmes.filter(isProximo24h);

  // 🕓 Loading
  if (loading) {
    return (
      <MainWrapper>
        <View className="items-center justify-center flex-1">
          <Text className="text-lg text-green-700">Carregando...</Text>
        </View>
      </MainWrapper>
    );
  }

  if (!user) return null;

  const nowTime = new Date();

  return (
    <MainWrapper>
      {/* 🔹 Status Bluetooth */}
      <View className="items-center mb-3">
        <Text
          className={`mt-5 font-semibold text-lg ${
            btStatus === "connected"
              ? "text-green-700"
              : btStatus === "connecting"
              ? "text-yellow-600"
              : "text-red-700"
          }`}
        >
          Bluetooth:{" "}
          {btStatus === "connected"
            ? "Conectado ✅"
            : btStatus === "connecting"
            ? "Conectando..."
            : "Desconectado ❌"}
        </Text>
      </View>

      {/* 🔹 Cabeçalho */}
      <View className="items-center"> {/* 🔹 MUDADO: items-center em vez de items-left */}
        <Text className="mb-1 text-green-800 text-lg font-semibold text-center">
          {nowTime.toLocaleTimeString("pt-BR", {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </Text>
        <Text className="text-4xl text-green-800 font-bold text-center tracking-wider">
          Olá <Text className="font-black">{user.nome}!</Text>
        </Text>

        {emptyMessage ? (
          <Text className="text-center mt-20 text-3xl text-green-800">
            {emptyMessage}
          </Text>
        ) : (
          <View className="mt-6">
            <Text className="text-xl mb-5 text-green-800 font-semibold pb-1 border-b border-green-800 w-fit self-center">
              Próximas 24h:
            </Text>
          </View>
        )}
      </View>

      {/* 🔹 Lista de alarmes - AGORA DENTRO DE UMA VIEW SEPARADA */}
      <View className="mt-4">
        {proximosAlarmes.length > 0 ? (
          proximosAlarmes.map((alarme) => (
            <View key={alarme.id}>
              <AlarmeContainer
                nome={alarme.medicamento.nome}
                compartimento={alarme.medicamento.compartimento_numero}
                quantidade={alarme.quantidade_dose}
                horario={alarme.hora}
                unidade={alarme.tipo}
              />
            </View>
          ))
        ) : (
          !emptyMessage && (
            <Text className="text-center text-lg text-green-700 mt-10">
              Nenhum alarme nas próximas 24 horas.
            </Text>
          )
        )}
      </View>
    </MainWrapper>
  );
}