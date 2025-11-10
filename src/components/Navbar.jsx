import { View, TextInput, Image } from "react-native";
import { Link } from "expo-router";
import { FontAwesome } from "@expo/vector-icons";

const Navbar = () => {
  return (
    <View className="mt-5 p-8 w-full h-[160px]">
      <View className="w-full flex-row items-center mb-5 justify-between">
        <Link href="/">
          <Image
            source={require('../../assets/logo.png')}
            className="w-[90px]"
          />
        </Link>

        <View className="flex flex-row items-center gap-3">
          <Link href="/profile">
            <FontAwesome name="user-circle" size={30} color="#15803d" />
          </Link>
          <Link href="/about">
            <FontAwesome name="question-circle" size={30} color="#15803d" />
          </Link>
        </View>
      </View>

    </View>
  );
};

export default Navbar;
