import React from "react";
import { View, StyleSheet, TextInput, TouchableOpacity, Text } from "react-native";

interface TodoInputProps {
  onAddTodo: (text: string) => void;
}

const TodoInput: React.FC<TodoInputProps> = ({ onAddTodo }) => {
  const [text, setText] = React.useState('');

  const handleTodo = () => {
    if (text.trim()) {
      onAddTodo(text);
      setText('');
    }
  };

  return (
    <View style={styles.containers}>
      <TextInput
        value={text}
        onChangeText={setText}
        style={styles.input}
        placeholder="Enter a new todo..."
      />
      <TouchableOpacity onPress={handleTodo} style={styles.addbutton}>
        <Text style={styles.addbuttonText}>Add</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  containers: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginRight: 10,
    borderRadius: 5,
  },
  addbutton: {
    backgroundColor: '#007AFF',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  addbuttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});

export default TodoInput;