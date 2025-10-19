import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { User } from "./user";

export type RootStackParamList = {
  SignIn: undefined;
  RegisterUser: { user?: User } | undefined;
  Dashboard: undefined;
};

export type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
