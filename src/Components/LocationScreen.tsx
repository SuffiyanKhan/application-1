import * as Location from 'expo-location';
import { useState } from 'react';
import { View, Text, Button, TouchableOpacity } from 'react-native';

function LocationScreen() {
    const [location, setLocation] = useState('');

    const getLocation = async () => {
        // Permission maango
        const { status } = await Location.requestForegroundPermissionsAsync();

        if (status !== 'granted') {
            alert('Permission nahi mili!');
            return;
        }

        // Location lo
        const loc = await Location.getCurrentPositionAsync({});
        setLocation(`Lat: ${loc.coords.latitude}, Long: ${loc.coords.longitude}`);
    };

    return (
        <View>
            <TouchableOpacity onPress={getLocation}>
                <Text>Get Location</Text>
            </TouchableOpacity>
            {/* <Button title="Get Location"  /> */}
            <Text>{location}</Text>
        </View>
    );
}

export default LocationScreen
