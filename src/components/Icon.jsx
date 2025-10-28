import { View, Text } from "react-native-web";
import { BsCapsule } from "react-icons/bs";

const Icon = () => {
    return (
        <View className="flex flex-row items-center gap-2">
            <BsCapsule className="text-4xl bg-red-900 p-1 rounded text-red-300" />
            <View>
                <Text className="text-xl font-semibold text-red-900 leading-none">Med</Text>
                <Text className="text-xl font-semibold text-white text-shadow-lg leading-none text-shadow-xs">Control</Text>
            </View>
        </View>
    )
};

export default Icon;