// import { useEffect, useState } from "react"
// import { Text, TouchableOpacity, View } from "react-native"
// import AsyncStorage from '@react-native-async-storage/async-storage';

import { View } from "react-native"
import LocationScreen from "~/Components/LocationScreen"

// function Home({ navigation }: any) {
//     const [userName, setUserName] = useState("salman");
//     const getData = async () => {
//         const response = await AsyncStorage.getItem("username");
//         if (response) {
//             setUserName(response)
//             console.log(response)
//         }
//     }
//     useEffect(() => {
//         getData()
//     }, [getData])
//     const hyandleChangeName = () => {
//         setUserName("Hamza")
//         AsyncStorage.setItem("username", "Hamza")
//         getData()
//     }
//     return (
//         <View>
//             <Text style={{ fontSize: 35 }}>Hello! Home Page</Text>
//             <Text style={{ fontSize: 30, fontWeight: 700 }}>
//                 {userName}
//             </Text>
//             <TouchableOpacity
//                 onPress={() => hyandleChangeName()}
//                 style={{
//                     backgroundColor: "#2563EB",
//                     paddingVertical: 12,
//                     paddingHorizontal: 20,
//                     borderRadius: 10,
//                     alignItems: "center",
//                     justifyContent: "center",
//                     marginTop: 20,
//                     shadowColor: "#000",
//                     shadowOffset: { width: 0, height: 2 },
//                     shadowOpacity: 0.2,
//                     shadowRadius: 4,
//                     elevation: 5,
//                 }}
//             >
//                 <Text
//                     style={{
//                         color: "#fff",
//                         fontSize: 16,
//                         fontWeight: "600",
//                     }}
//                 >
//                     Change Name
//                 </Text>
//             </TouchableOpacity>
//             <TouchableOpacity
//                 onPress={() => navigation.navigate("About")}
//                 style={{
//                     backgroundColor: "#2563EB",
//                     paddingVertical: 12,
//                     paddingHorizontal: 20,
//                     borderRadius: 10,
//                     alignItems: "center",
//                     justifyContent: "center",
//                     marginTop: 20,
//                     shadowColor: "#000",
//                     shadowOffset: { width: 0, height: 2 },
//                     shadowOpacity: 0.2,
//                     shadowRadius: 4,
//                     elevation: 5,
//                 }}
//             >
//                 <Text
//                     style={{
//                         color: "#fff",
//                         fontSize: 16,
//                         fontWeight: "600",
//                     }}
//                 >
//                     Go to About us Page
//                 </Text>
//             </TouchableOpacity>
//         </View>
//     )
// }

// export default Home



function Home() {
    return (
        <View>
            <LocationScreen />
        </View>
    )
}

export default Home
