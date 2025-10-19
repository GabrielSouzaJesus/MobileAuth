import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthService } from './authService';
import { User } from '../types/user';

export const resetAndInitializeData = async () => {
  try {
    await AsyncStorage.clear();
    
    const sampleUsers: User[] = [
      {
        id: '1',
        name: 'Gabriel Souza',
        login: 'gabrielsouza',
        password: '1234',
        createdAt: new Date().toISOString(),
      },
      {
        id: '2',
        name: 'Vitor Brito',
        login: 'vitorbrito',
        password: '1234',
        createdAt: new Date().toISOString(),
      },
      {
        id: '3',
        name: 'Jennifer',
        login: 'jennifer',
        password: '1234',
        createdAt: new Date().toISOString(),
      },
    ];

    for (const user of sampleUsers) {
      await AuthService.saveUser(user);
    }
  } catch (error) {
    console.error('Erro ao resetar e inicializar dados:', error);
  }
};

export const initializeSampleData = async () => {
  try {
    const existingUsers = await AuthService.getUsers();
    
    if (existingUsers.length === 0) {
      const sampleUsers: User[] = [
        {
          id: '1',
          name: 'Gabriel Souza',
          login: 'gabrielsouza',
          password: '1234',
          createdAt: new Date().toISOString(),
        },
        {
          id: '2',
          name: 'Vitor Brito',
          login: 'vitorbrito',
          password: '1234',
          createdAt: new Date().toISOString(),
        },
        {
          id: '3',
          name: 'Jennifer',
          login: 'jennifer',
          password: '1234',
          createdAt: new Date().toISOString(),
        },
      ];

      for (const user of sampleUsers) {
        await AuthService.saveUser(user);
      }
    }
  } catch (error) {
    console.error('Erro ao inicializar dados de exemplo:', error);
  }
};
