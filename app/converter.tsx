import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import "./global.css";

export default function ConverterScreen() {
    return (
        <SafeAreaView>
            <View className="flex-1 items-center justify-center bg-white">
                <Text className="text-xl font-bold text-blue-500">
                    Converter
                </Text>
            </View>

            <View>
                <Text>Converter</Text>
                <Text>Quick unit conversions</Text>
            </View>
        </SafeAreaView>
    );
}