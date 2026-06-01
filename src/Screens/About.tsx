import { Text, TouchableOpacity, View } from "react-native"

function About({ navigation }: any) {
    return (
        <View>
            <Text style={{ fontSize: 35 }}>Hello! About us Page</Text>
            <TouchableOpacity
                onPress={() => navigation.navigate("Contact")}
                style={{
                    backgroundColor: "#2563EB",
                    paddingVertical: 12,
                    paddingHorizontal: 20,
                    borderRadius: 10,
                    alignItems: "center",
                    justifyContent: "center",
                    marginTop: 20,
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.2,
                    shadowRadius: 4,
                    elevation: 5,
                }}
            >
                <Text
                    style={{
                        color: "#fff",
                        fontSize: 16,
                        fontWeight: "600",
                    }}
                >
                    Go to Contact us Pgae
                </Text>
            </TouchableOpacity>
        </View>
    )
}

export default About
