import { View, Image } from "react-native";

const AuthWrapper = ({ children }) => {
    return (
        <View className="flex-1 bg-green-200">
            <View className="p-10 items-center">
                <Image className="scale-125"/>
            </View>

            {children}
        </View>
    );
};

export default AuthWrapper;
