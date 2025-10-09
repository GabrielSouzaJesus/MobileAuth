import { NativeStackNavigationProp } from "@react-navigation/native-stack";

export type RootStackParamList = {
  SignIn: undefined;
  RegisterUser: undefined;
  Dashboard: undefined;
};

export type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
