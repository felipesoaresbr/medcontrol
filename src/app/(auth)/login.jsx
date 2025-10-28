import { View, Text } from "react-native";
import AuthWrapper from "../../components/layout/AuthWrapper";
import "../../styles/global.css";
const Login = () => {
    return (
        <AuthWrapper>
            <View className="bg-white flex-1 rounded-t-4xl p-10 shadow-lg shadow-black/40">
                <Text className="text-center text-4xl p-2 text-red-900 font-black tracking-wider">Bem-Vindo!</Text>
            </View>
            



            
        </AuthWrapper>

    )
}

export default Login;