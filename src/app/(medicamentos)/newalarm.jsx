import { View, TextInput, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Link, useLocalSearchParams, router } from "expo-router";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

const DIAS_SEMANA = [
  { nome: "dom", label: "Domingo" },
  { nome: "seg", label: "Segunda" },
  { nome: "ter", label: "Terça" },
  { nome: "qua", label: "Quarta" },
  { nome: "qui", label: "Quinta" },
  { nome: "sex", label: "Sexta" },
  { nome: "sab", label: "Sábado" },
];

const NewAlarm = () => {
  const { medicamentoId } = useLocalSearchParams();
  const [user, setUser] = useState(null);

  const [values, setValues] = useState({
    hora: "",
    dias_semana: [], // ex: ["segunda", "quarta"]
    tipo: "",
    quantidade_dose: "",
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

  const handleChangeValue = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  const toggleDia = (dia) => {
    setValues((prev) => {
      const dias = prev.dias_semana.includes(dia)
        ? prev.dias_semana.filter((d) => d !== dia)
        : [...prev.dias_semana, dia];
      return { ...prev, dias_semana: dias };
    });
  };

  const handleSubmit = async () => {
    if (!user) {
      console.log("Usuário não encontrado, não é possível cadastrar alarme.");
      return;
    }

    console.log("Enviando dados:", {
      ...values,
      usuarioId: user.id,
      medicamentoId,
    });

    try {
      const response = await axios.post(
        `http://10.10.10.23:8998/medicamentos/${medicamentoId}/alarmes`,
        {
          hora: values.hora,
          dias_semana: values.dias_semana,
          tipo: values.tipo,
          quantidade_dose: values.quantidade_dose,
          usuarioId: user.id,
        }
      );

      console.log("Resposta da API:", response.data);
      if (response.status === 201) {
        alert("Alarme cadastrado com sucesso!");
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
        <Text className="text-lg font-semibold text-green-800">Hora</Text>
        <TextInput
          className="border px-3 rounded border-green-500 mb-4 text-lg"
          value={values.hora}
          onChangeText={(t) => handleChangeValue("hora", t)}
          placeholder="Ex: 08:00"
        />

        <Text className="text-lg font-semibold text-green-800 mb-2">
          Dias da semana
        </Text>
        <View className="flex-row flex-wrap mb-4">
          {DIAS_SEMANA.map((dia) => {
            const selecionado = values.dias_semana.includes(dia.nome);
            return (
              <Pressable
                key={dia.nome}
                onPress={() => toggleDia(dia.nome)}
                className={`px-3 py-2 rounded-lg border ${
                  selecionado
                    ? "bg-green-300 border-green-500"
                    : "bg-green-100 border-green-300"
                }`}
              >
                <Text
                  className={`font-semibold ${
                    selecionado ? "text-white" : "text-green-800"
                  }`}
                >
                  {dia.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text className="text-lg font-semibold text-green-800">Tipo</Text>
        <TextInput
          className="border px-3 rounded border-green-500 mb-4 text-lg"
          value={values.tipo}
          onChangeText={(t) => handleChangeValue("tipo", t)}
          placeholder="Ex: comprimido, cápsula..."
        />

        <Text className="text-lg font-semibold text-green-800">
          Quantidade da dose
        </Text>
        <TextInput
          className="border px-3 rounded border-green-500 mb-4 text-lg"
          keyboardType="numeric"
          value={values.quantidade_dose}
          onChangeText={(t) => handleChangeValue("quantidade_dose", t)}
          placeholder="Ex: 1"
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

export default NewAlarm;
