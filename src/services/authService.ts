import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, AuthUser, CreateUserData } from '../types/user';

const USERS_KEY = '@users';
const CURRENT_USER_KEY = '@current_user';

export class AuthService {
  static async saveUser(user: User): Promise<void> {
    try {
      const users = await this.getUsers();
      const existingUserIndex = users.findIndex(u => u.id === user.id);
      
      if (existingUserIndex >= 0) {
        users[existingUserIndex] = user;
      } else {
        users.push(user);
      }
      
      await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
    } catch (error) {
      console.error('Erro ao salvar usuário:', error);
      throw error;
    }
  }

  static async getUsers(): Promise<User[]> {
    try {
      const users = await AsyncStorage.getItem(USERS_KEY);
      return users ? JSON.parse(users) : [];
    } catch (error) {
      console.error('Erro ao buscar usuários:', error);
      return [];
    }
  }

  static async getUserById(id: string): Promise<User | null> {
    try {
      const users = await this.getUsers();
      return users.find(user => user.id === id) || null;
    } catch (error) {
      console.error('Erro ao buscar usuário por ID:', error);
      return null;
    }
  }

  static async getUserByLogin(login: string): Promise<User | null> {
    try {
      const users = await this.getUsers();
      return users.find(user => user.login === login) || null;
    } catch (error) {
      console.error('Erro ao buscar usuário por login:', error);
      return null;
    }
  }

  static async deleteUser(id: string): Promise<void> {
    try {
      const users = await this.getUsers();
      const filteredUsers = users.filter(user => user.id !== id);
      await AsyncStorage.setItem(USERS_KEY, JSON.stringify(filteredUsers));
    } catch (error) {
      console.error('Erro ao deletar usuário:', error);
      throw error;
    }
  }

  static async authenticate(credentials: AuthUser): Promise<User | null> {
    try {
      const user = await this.getUserByLogin(credentials.login);
      
      if (user && user.password === credentials.password) {
        await this.setCurrentUser(user);
        return user;
      }
      
      return null;
    } catch (error) {
      console.error('Erro na autenticação:', error);
      return null;
    }
  }

  static async setCurrentUser(user: User): Promise<void> {
    try {
      await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    } catch (error) {
      console.error('Erro ao definir usuário atual:', error);
      throw error;
    }
  }

  static async getCurrentUser(): Promise<User | null> {
    try {
      const user = await AsyncStorage.getItem(CURRENT_USER_KEY);
      return user ? JSON.parse(user) : null;
    } catch (error) {
      console.error('Erro ao buscar usuário atual:', error);
      return null;
    }
  }

  static async logout(): Promise<void> {
    try {
      await AsyncStorage.removeItem(CURRENT_USER_KEY);
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
      throw error;
    }
  }

  static async createUser(userData: CreateUserData): Promise<User> {
    try {
      const existingUser = await this.getUserByLogin(userData.login);
      if (existingUser) {
        throw new Error('Já existe um usuário com este login');
      }

      if (userData.password !== userData.confirmPassword) {
        throw new Error('As senhas não coincidem');
      }

      const newUser: User = {
        id: Date.now().toString(),
        name: userData.name,
        login: userData.login,
        password: userData.password,
        createdAt: new Date().toISOString(),
      };

      await this.saveUser(newUser);
      return newUser;
    } catch (error) {
      console.error('Erro ao criar usuário:', error);
      throw error;
    }
  }

  static async updateUser(id: string, userData: Partial<CreateUserData>): Promise<User> {
    try {
      const user = await this.getUserById(id);
      if (!user) {
        throw new Error('Usuário não encontrado');
      }

      if (userData.login && userData.login !== user.login) {
        const existingUser = await this.getUserByLogin(userData.login);
        if (existingUser) {
          throw new Error('Já existe um usuário com este login');
        }
      }

      if (userData.password && userData.confirmPassword && userData.password !== userData.confirmPassword) {
        throw new Error('As senhas não coincidem');
      }

      const updatedUser: User = {
        ...user,
        name: userData.name || user.name,
        login: userData.login || user.login,
        password: userData.password || user.password,
      };

      await this.saveUser(updatedUser);
      return updatedUser;
    } catch (error) {
      console.error('Erro ao atualizar usuário:', error);
      throw error;
    }
  }
}
