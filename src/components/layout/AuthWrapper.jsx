import { View } from "react-native";
import Icon from "../Icon";

const AuthWrapper = ({ children }) => {
    return (
        <View className="flex-1 bg-red-300">
            <View className="p-10 items-center">
                <Icon className="scale-125"/>
            </View>

            {children}
        </View>
    );
};

export default AuthWrapper;
