import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import TodoInput from './src/components/TodoInput';

interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

function App(): React.JSX.Element {
  const [todos, setTodos] = useState<Todo[]>([]);

  const addTodo = (text: string) => {
    setTodos([...todos, { id: Date.now().toString(), text, completed: false }]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.headertext}>Todo APP</Text>
      <TodoInput onAddTodo={addTodo} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  headertext: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
});

export default App;