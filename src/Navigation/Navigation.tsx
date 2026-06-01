import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import About from '~/Screens/About';
// import Contact from '~/Screens/COntact';
import Home from '~/Screens/Home';


const Stack = createNativeStackNavigator();


function Navigation() {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Home">
                <Stack.Screen name="Home" component={Home} />
                <Stack.Screen name="About" component={About} />
                {/* <Stack.Screen name="Contact" component={Contact} /> */}
            </Stack.Navigator>
        </NavigationContainer>
    )
}

export default Navigation
