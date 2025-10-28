import { View } from "react-native";
import Icon from "./Icon";
import { BsPatchQuestion, BsPersonCircle, BsSearch } from "react-icons/bs";
import { Link } from "expo-router";
import "../styles/global.css";
import { SafeAreaView, TextInput } from "react-native";


const Navbar = () => {
    return (
        <SafeAreaView className="p-8 w-full h-[160px]">
            <View className="w-full flex-row items-center mb-5 justify-between">
                <Link href="/">
                    <Icon />
                </Link>

                <View className="flex flex-row items-center gap-3">
                    <Link href="/profile">
                        <BsPersonCircle className="text-red-900 text-3xl" />
                    </Link>
                    <Link href="/about">
                        <BsPatchQuestion className="text-red-900 text-3xl" />
                    </Link>
                </View>
            </View>
            <View className="border-b flex flex-row border-red-800 overflow-hidden p-4 items-center h-15">
                <TextInput className="w-[90%] outline-none placeholder:text-red-900 h-full text-md" placeholder="Digite um medicamento ou horário..."/>
                <BsSearch className="w-[10%] text-lg text-red-900"/>
            </View>
        </SafeAreaView>
    );
};

export default Navbar;
