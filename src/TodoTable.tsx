import type { Todo } from "./types";
import { DataGrid, GridActionsCellItem } from "@mui/x-data-grid";
import type { GridColDef, GridRowParams } from "@mui/x-data-grid";
import DeleteIcon from '@mui/icons-material/Delete';

type TodoTableProps = {
  todos: Todo[];
  handleDelete: (id: number) => void;
}

function TodoTable(props: TodoTableProps) {
  const columns: GridColDef[] = [
    { field: "description", width: 300 },
    { field: "duedate" },
    { field: "priority" },
    {
      field: 'actions',
      type: 'actions',
      getActions: (params: GridRowParams) => [
        <GridActionsCellItem 
          icon={<DeleteIcon />}
          onClick={() => props.handleDelete(params.row.id)}
          label="Delete"
        />
      ]
    },
  ];

  return(
    <div style={{ width: '80%', height: 500, margin: 'auto' }}>
      <DataGrid rows={props.todos} columns={columns} />
    </div>
  );
}

export default TodoTable;