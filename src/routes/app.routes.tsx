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
                headerStyle: {
                backgroundColor:"#0B0817",
            }}}
        />
        <Screen
            name="RegisterUser"
            component={RegisterUser}
        />

        <Screen
            name="Dashboard"
            component={Dashboard}
        />
    </Navigator>
);

export default AppRoutes;