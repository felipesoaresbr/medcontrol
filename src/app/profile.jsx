import { View, Text } from "react-native";
import { Link } from 'expo-router';
import { IoSettingsOutline } from "react-icons/io5";
import { BsPencilSquare } from "react-icons/bs";
import MainWrapper from "../components/layout/MainWrapper";
import { Image } from "react-native";

const Profile = () => {
    return (
        <MainWrapper>

            <View className="items-center mt-10">
                <Image source={require('../../assets/vectors/undraw_male-avatar_zkzx.svg')} style={{width: 240, height: 240}} className="mb-3"/>
                
                <Text className="mb-5 text-4xl text-red-900 font-bold">Felipe Soares</Text>
                <View className="gap-3">
                    <Link href="/hub" className="w-[280px] flex flex-row items-center justify-between bg-white border border-red-500 text-red-700 font-semibold p-3 rounded-2xl tracking-wide text-lg">
                        <Text>Gerenciar medicamentos</Text>
                        <IoSettingsOutline />
                    </Link>
                    <Link href="/" className="flex w-[280px] flex-row items-center bg-white border border-red-500 p-3 justify-between rounded-2xl text-red-700 font-semibold text-lg tracking-wide">
                        <Text>Editar perfil</Text>
                        <BsPencilSquare />
                    </Link>
                </View>

            </View>

        </MainWrapper>

    )
};

export default Profile;