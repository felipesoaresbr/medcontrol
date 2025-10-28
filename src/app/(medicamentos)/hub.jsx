import { View, Text } from "react-native";
import { PiNotePencil, PiTrash, PiPillFill, PiArrowFatLeftFill } from "react-icons/pi";
import { Link } from "expo-router";

const Hub = () => {

    const medicamentos = [
        { id: 1, nome: "alendronato de sódio", horas: "08:00", quantidade: 1, unidade: "Cps", dias: 7 },
        { id: 2, nome: "dipirona monoidratada", horas: "08:00", quantidade: 1, unidade: "Cps", dias: 5 }
    ]

    return (
        <View className="items-center p-10">
            <header className="w-full">
                <Link href="/profile">
                    <PiArrowFatLeftFill className="h-10 w-10 text-red-900" />
                </Link>
            </header>
            {
                medicamentos.map((medicamento) => (
                    <View key={medicamento.id} className="rounded-lg p-4 shadow-md bg-white shadow-black/10 border border-gray-300 h-fit w-full mt-5">
                        <Text className="border-b border-red-900 uppercase mb-4 font-bold text-lg text-red-900">
                            {medicamento.nome}
                        </Text>
                        <View className="flex flex-row justify-between items-center">
                            <Text className="text-gray-800 font-semibold text-lg">
                                Horário:
                            </Text>
                            <Text className="text-gray-800 font-semibold text-lg">
                                A cada {medicamento.horas} Hrs
                            </Text>
                        </View>

                        <View className="flex flex-row justify-between items-center">
                            <Text className="text-lg font-semibold text-gray-800">Quantidade: </Text> <Text className="text-lg font-semibold text-gray-800">{medicamento.quantidade} {medicamento.unidade} </Text>
                        </View>
                        <View className="flex flex-row justify-between items-center">
                            <Text className="text-gray-800 font-semibold text-lg">
                                Duração:
                            </Text>
                            <Text className="text-gray-800 font-semibold text-lg">
                                {medicamento.dias} dias
                            </Text>
                        </View>
                        <View className="flex flex-col space-y-2">
                            <View className="flex flex-row items-center gap-2 mt-3 text-lg bg-red-800 text-white font-semibold w-full justify-between rounded py-1 px-3">
                                Editar <PiNotePencil />
                            </View>
                            <View className="flex flex-row items-center gap-2 mt-3 text-lg bg-red-800 text-white font-semibold w-full justify-between rounded py-1 px-3">
                                Excluir <PiTrash />
                            </View>
                            <View className="flex flex-row items-center gap-2 mt-3 text-lg bg-red-800 text-white font-semibold w-full justify-between rounded py-1 px-3">
                                Bula <PiPillFill />
                            </View>
                        </View>

                    </View>
                ))
            }



        </View>
    )
};

export default Hub;