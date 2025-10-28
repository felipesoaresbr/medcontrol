import { View, Text, SafeAreaView } from 'react-native';
import MedicacaoContainer from '../components/MedicacaoContainer';
import MainWrapper from '../components/layout/MainWrapper';
export default function Home() {
    const medicamento1 = {
        nome: "alendronato de sódio",
        horas: "08:00",
        quantidade: 1,
        unidade: "Cps"
    };

    const user = {
        nome: "Felipe"
    }

    const nowTime = new Date();

    return (
        <MainWrapper>

            <SafeAreaView className="items-left">
                <Text className="mb-1 text-red-800 text-lg font-semibold text-center">
                    { /* Hora atual */}
                    {nowTime.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                </Text>
                { /* Display de nome de usuário */}
                <Text className="text-4xl text-red-900 font-bold text-center tracking-wider">
                    Olá <Text className="font-black">{user.nome}!</Text>
                </Text>

                <View className="mt-6">
                    <Text className="text-xl mb-5 text-red-800 font-semibold pb-1 border-b border-red-800 w-fit self-center">
                        Próximas Medicações:
                    </Text>
                    { /* Exibição de próximas medicações */}
                    <MedicacaoContainer nome={medicamento1.nome} horas={medicamento1.horas} quantidade={medicamento1.quantidade} unidade={medicamento1.unidade} />
                </View>

            </SafeAreaView>
        </MainWrapper>

    );
}
