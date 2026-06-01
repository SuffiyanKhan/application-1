
import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { View, Button, Image } from 'react-native';

function GalleryComponenet() {
    const [image, setImage] = useState('');

    const galleryKholo = async () => {
        // Permission maango
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (status !== 'granted') {
            alert('Permission nahi mili!');
            return;
        }

        // Gallery kholo
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            quality: 1,
        });

        if (!result.canceled) {
            setImage(result.assets[0].uri);
        }
    };

    return (
        <View>
            <Button title="📁 Gallery Kholo" onPress={galleryKholo} />
            {image && (
                <Image source={{ uri: image }} style={{ width: 200, height: 200 }} />
            )}
        </View>
    );
}

export default GalleryComponenet
