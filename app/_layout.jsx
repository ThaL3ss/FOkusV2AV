import { Drawer } from 'expo-router/drawer';

export default function Layout() {
  return (
    <Drawer
      screenOptions={{
        drawerStyle: {
          backgroundColor: "#021123"
        },
        drawerLabelStyle: {
          color: "#FFF",
        },
        headerStyle: {                    //define  acustomização de todos os headers
          backgroundColor: '#021123',
        },
        headerTintColor: '#FFF',
      }}
    >
      {/* Esconder deawer na tela inicial */}
      <Drawer.Screen
        name='index'
        options={{
          drawerItemStyle: { display: 'none' },
          headerShown: false,
        }}
      />
      {/* Configs do pomodoro */}
      <Drawer.Screen
        name='pomodoro'
        options={{
          drawerLabel: 'Timer',
          title: '',
        }}
      />

      {/* Configs do viaceo */}
      <Drawer.Screen
        name='viacep'
        options={{
          drawerLabel: 'Meu Cep',
          title: '',
        }}
      />
      {/* Configs do task */}
      <Drawer.Screen
        name='task/index'
        options={{
          drawerLabel: 'Lista de tarefas',
          title: '',
        }}
      />
      {/* Configs do task */}
      <Drawer.Screen
        name='addtask/index'
        options={{
          drawerLabel: 'Adicionar Tarefas',
          headerShown: false,
        }}
      />

    </Drawer>
  )
}
