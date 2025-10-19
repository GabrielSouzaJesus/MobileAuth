import React from "react";
import { createNativeStackNavigator} from "@react-navigation/native-stack";

import SignIn from "../screens/signIn";
import RegisterUser from "../screens/registerUser";
import Dashboard from "../screens/dashboard";

const { Navigator, Screen}= createNativeStackNavigator();

const AppRoutes: React.FC = () => (
    <Navigator
        initialRouteName={'SignIn'}
        screenOptions={{headerShown: false}}
    >

        <Screen
            name="SignIn"
            component={SignIn}
            options={{
                headerShown: false,
            }}
        />
        <Screen
            name="RegisterUser"
            component={RegisterUser}
            options={{
                headerShown: false,
            }}
        />
        <Screen
            name="Dashboard"
            component={Dashboard}
            options={{
                headerShown: false,
            }}
        />
    </Navigator>
);

export default AppRoutes;