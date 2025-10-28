import { View, Text } from "react-native";

const MedicacaoContainer = ({ nome, horas, quantidade, unidade }) => {
    return (
        <View className="border-2 bg-blue-100 border-blue-200 shadow-md shadow-black/5 rounded-3xl flex flex-row justify-between overflow-hidden relative">
            <View className="shadow-lg rounded-r-full absolute h-full flex-1 -z-1 w-[60%] bg-white">

            </View>
            <View className="p-3 flex flex-row justify-between w-full">

                <Text className="w-1/2 text-left uppercase font-semibold text-lg leading-tight tracking-tighter text-blue-950">{nome}</Text>

                <View className="justify-center flex-col">
                    <Text className="text-blue-950 text-right text-xl font-bold">{horas}</Text>
                    <Text className="font-semibold text-blue-950 text-right">Quantidade: {quantidade} {unidade}</Text>
                </View>
            </View>

        </View>
    );
};


export default MedicacaoContainer;