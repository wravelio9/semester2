import { create } from "zustand";
import type { Task } from "../types/task";

interface TaskState {
  tasks: Task[];
  searchQuery: string;
  selectedTask: Task | null;

  addTask: (task: Task) => void;
  deleteTask: (id: string) => void;
  deleteAll: () => void;

  updateTaskStatus: (id: string, status: Task["status"]) => void;
  updateTask: (task: Task) => void;

  setSearchQuery: (q: string) => void;
  setSelectedTask: (task: Task | null) => void;
}

export const useTaskStore = create<TaskState>((set) => ({
  tasks: [],
  searchQuery: "",
  selectedTask: null,

  addTask: (task) =>
    set((s) => ({ tasks: [...s.tasks, task] })),

  deleteTask: (id) =>
    set((s) => ({ tasks: s.tasks.filter((t) => t.id !== id) })),

  deleteAll: () =>
    set({ tasks: [] }),
  
  updateTaskStatus: (id, status) =>
    set((s) => ({
      tasks: s.tasks.map((t) =>
        t.id === id ? { ...t, status } : t
      ),
    })),
    
  updateTask: (updatedTask) =>
    set((s) => ({
      tasks: s.tasks.map((t) =>
        t.id === updatedTask.id ? updatedTask : t
      ),
    })),

  setSearchQuery: (q) =>
    set({ searchQuery: q }),

  setSelectedTask: (task) =>
    set({ selectedTask: task }),
}));
