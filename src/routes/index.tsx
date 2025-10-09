import React, {useContext} from "react";
import {ActivityIndicator, View} from "react-native";
import {NavigationContainer} from "@react-navigation/native";
import AppRoutes from "./app.routes";

const Routes: React.FC = () => {

    return (
        <NavigationContainer>
            <AppRoutes/>
        </NavigationContainer>
    );
}

export default Routes;