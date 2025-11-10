// components/MainLayout.jsx
import { View } from 'react-native';
import Navbar from '../Navbar';

const MainWrapper = ({ children }) => {
    return (
        <View className="bg-green-200 flex-1 relative">
            <Navbar />
            <View className="flex-1 bg-white rounded-t-[999px] shadow-lg p-8 w-full overflow-hidden">
                {children}
            </View>
        </View>
    );
};

export default MainWrapper;
