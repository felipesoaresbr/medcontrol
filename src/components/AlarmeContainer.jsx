import { View, Text } from "react-native";
import { useEffect, useState } from "react";

const AlarmeContainer = ({ nome, compartimento, horario, quantidade, unidade }) => {
    const [tempoRestante, setTempoRestante] = useState("");

    const abreviarUnidade = (unidade) => {
        if (!unidade) return "";
        const u = unidade.toLowerCase();
        if (u.includes("comprimido")) return "comp.";
        if (u.includes("cápsula") || u.includes("capsula")) return "caps.";
        return unidade;
    };

    // ✅ Função precisa e robusta
    const calcularTempoRestante = (horario) => {
        if (!horario) return "";

        const agora = new Date();
        const [h, m] = horario.split(":").map(Number);

        // cria uma cópia do horário atual e define as horas/minutos
        const horarioAlarme = new Date(agora);
        horarioAlarme.setHours(h, m, 0, 0);

        // se o horário já passou hoje → adiciona 1 dia
        if (horarioAlarme.getTime() <= agora.getTime()) {
            horarioAlarme.setDate(horarioAlarme.getDate() + 1);
        }

        const diffMs = horarioAlarme.getTime() - agora.getTime();
        const diffMin = Math.floor(diffMs / 60000);
        const horas = Math.floor(diffMin / 60);
        const minutos = diffMin % 60;

        if (horas === 0 && minutos === 0) return "Agora";
        if (horas === 0) return `Em ${minutos} min`;
        if (minutos === 0) return `Em ${horas}h`;
        return `Em ${horas}h ${minutos}min`;
    };

    useEffect(() => {
        let isMounted = true;

        const atualizarTempo = () => {
            if (isMounted) setTempoRestante(calcularTempoRestante(horario));
        };

        atualizarTempo();
        const intervalo = setInterval(atualizarTempo, 60000);

        return () => {
            isMounted = false;
            clearInterval(intervalo);
        };
    }, [horario]);

    return (
        <View className="border-2 bg-blue-100 border-blue-200 shadow-md shadow-black/5 rounded-3xl flex flex-row justify-between overflow-hidden relative">
            <View className="shadow-lg rounded-r-full absolute h-full flex-1 -z-1 w-[60%] bg-white" />

            <View className="p-3 flex flex-row items-center justify-between w-full">
                <View className="w-1/2">
                    <Text className="w-full text-left uppercase font-semibold text-lg leading-tight tracking-tighter text-blue-950">
                        {nome}
                    </Text>
                    <Text className="w-full text-left uppercase font-semibold text-lg leading-tight tracking-tighter text-blue-950">
                        Compartimento: {compartimento}
                    </Text>
                </View>

                <View className="justify-center flex-col">
                    {horario && (
                        <>
                            <Text className="text-blue-950 text-right text-xl font-bold">
                                {horario}
                            </Text>
                            <Text className="text-blue-700 text-right font-medium">
                                {tempoRestante}
                            </Text>
                        </>
                    )}
                    <Text className="font-semibold text-blue-950 text-right">
                        Quantidade: {quantidade} {abreviarUnidade(unidade)}
                    </Text>
                </View>
            </View>
        </View>
    );
};

export default AlarmeContainer;
