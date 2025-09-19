export type Priority = "low" | "medium" | "high";

export type Todo = {
  description: string;
  duedate: string;
  priority: Priority;
  id: string;
}