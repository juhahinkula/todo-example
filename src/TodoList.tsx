import { useState } from "react";
import type { Todo, Priority } from "./types";
import TodoTable from "./TodoTable";
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import { v4 as uuidv4 } from 'uuid';

function TodoList() {
  const [todo, setTodo] = useState<Todo>({
    id: "", 
    description: "", 
    duedate: "",
    priority: "low"
  });
  const [todos, setTodos] = useState<Todo[]>([]);

  const handleAdd = () => {
    if (!todo.description) {
      alert("Enter description first")
      return;
    }

    setTodos([{...todo, id: uuidv4() }, ...todos]);
    setTodo({id: "", description: "", duedate: "", priority: "low"});
  }

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure?")) {
      setTodos(todos.filter((todo) => id !== todo.id));
    }
  }

  return(
    <>
      <Stack
        mt={1} 
        mb={1}
        direction="row" 
        spacing={2} 
        alignItems="center" 
        justifyContent="center"
      >
        <TextField 
          label="Description"
          value={todo.description}
          onChange={event => setTodo({...todo, description: event.target.value})}
        />
        <TextField
          type="date"
          value={todo.duedate}
          onChange={event => setTodo({...todo, duedate: event.target.value})}
        />
        <TextField
          select
          slotProps={{
            select: {
              native: true
            }
          }}
          title="Priorty"
          value={todo.priority}
          onChange={event => setTodo({...todo, priority: event.target.value as Priority})}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </TextField>
        <Button variant="outlined" onClick={handleAdd}>Add Todo</Button>
      </Stack>
      <TodoTable todos={todos} handleDelete={handleDelete} />
    </>
  );
}

export default TodoList;