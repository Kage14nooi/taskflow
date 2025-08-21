"use client";
import React, { useState, useEffect, useMemo } from "react";
import {
  Plus,
  Search,
  Filter,
  Check,
  Trash2,
  Edit3,
  Calendar,
  Clock,
  User,
  Star,
  BarChart3,
  Settings,
  Bell,
} from "lucide-react";

const TaskManager = () => {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Développer l'interface utilisateur",
      description: "Créer les composants React pour le dashboard principal",
      category: "Développement",
      priority: "high",
      status: "in-progress",
      dueDate: "2025-08-25",
      assignee: "John Doe",
      createdAt: "2025-08-20",
    },
    {
      id: 2,
      title: "Intégration API REST",
      description: "Connecter l'application aux services backend",
      category: "Backend",
      priority: "high",
      status: "todo",
      dueDate: "2025-08-28",
      assignee: "Jane Smith",
      createdAt: "2025-08-19",
    },
    {
      id: 3,
      title: "Tests unitaires",
      description: "Écrire les tests pour les composants principaux",
      category: "Testing",
      priority: "medium",
      status: "completed",
      dueDate: "2025-08-22",
      assignee: "Mike Johnson",
      createdAt: "2025-08-18",
    },
    {
      id: 4,
      title: "Documentation technique",
      description: "Rédiger la documentation de l'API",
      category: "Documentation",
      priority: "low",
      status: "todo",
      dueDate: "2025-08-30",
      assignee: "Sarah Wilson",
      createdAt: "2025-08-21",
    },
  ]);

  const [activeView, setActiveView] = useState("board");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterPriority, setFilterPriority] = useState("all");
  const [showAddTask, setShowAddTask] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    category: "Développement",
    priority: "medium",
    dueDate: "",
    assignee: "",
  });

  const categories = [
    "Développement",
    "Backend",
    "Testing",
    "Documentation",
    "Design",
  ];
  const priorities = { low: "Basse", medium: "Moyenne", high: "Haute" };
  const statuses = {
    todo: "À faire",
    "in-progress": "En cours",
    completed: "Terminé",
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        filterCategory === "all" || task.category === filterCategory;
      const matchesPriority =
        filterPriority === "all" || task.priority === filterPriority;

      return matchesSearch && matchesCategory && matchesPriority;
    });
  }, [tasks, searchTerm, filterCategory, filterPriority]);

  const taskStats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === "completed").length;
    const inProgress = tasks.filter((t) => t.status === "in-progress").length;
    const todo = tasks.filter((t) => t.status === "todo").length;

    return { total, completed, inProgress, todo };
  }, [tasks]);

  const addTask = () => {
    if (newTask.title.trim()) {
      const task = {
        id: Date.now(),
        ...newTask,
        status: "todo",
        createdAt: new Date().toISOString().split("T")[0],
      };
      setTasks([...tasks, task]);
      setNewTask({
        title: "",
        description: "",
        category: "Développement",
        priority: "medium",
        dueDate: "",
        assignee: "",
      });
      setShowAddTask(false);
    }
  };

  const updateTask = (id, updates) => {
    setTasks(
      tasks.map((task) => (task.id === id ? { ...task, ...updates } : task))
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "bg-red-500";
      case "medium":
        return "bg-yellow-500";
      case "low":
        return "bg-green-500";
      default:
        return "bg-gray-500";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-500";
      case "in-progress":
        return "bg-blue-500";
      case "todo":
        return "bg-gray-500";
      default:
        return "bg-gray-500";
    }
  };

  const TaskCard = ({ task }) => (
    <div
      className="bg-white rounded-lg shadow-md p-4 mb-4 border-l-4 hover:shadow-lg transition-all duration-200"
      style={{
        borderLeftColor:
          getPriorityColor(task.priority).replace("bg-", "#") === "#red-500"
            ? "#ef4444"
            : getPriorityColor(task.priority).replace("bg-", "#") ===
              "#yellow-500"
            ? "#eab308"
            : "#22c55e",
      }}
    >
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-semibold text-gray-800 text-lg">{task.title}</h3>
        <div className="flex gap-2">
          <button
            onClick={() => setEditingTask(task)}
            className="text-blue-500 hover:text-blue-700 p-1 rounded"
          >
            <Edit3 className="w-4 h-4" />
          </button>
          <button
            onClick={() => deleteTask(task.id)}
            className="text-red-500 hover:text-red-700 p-1 rounded"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <p className="text-gray-600 mb-3 text-sm">{task.description}</p>

      <div className="flex flex-wrap gap-2 mb-3">
        <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
          {task.category}
        </span>
        <span
          className={`px-2 py-1 text-white text-xs rounded-full ${getPriorityColor(
            task.priority
          )}`}
        >
          {priorities[task.priority]}
        </span>
      </div>

      <div className="flex justify-between items-center text-sm text-gray-500">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            {new Date(task.dueDate).toLocaleDateString("fr-FR")}
          </span>
          <span className="flex items-center gap-1">
            <User className="w-4 h-4" />
            {task.assignee}
          </span>
        </div>

        <select
          value={task.status}
          onChange={(e) => updateTask(task.id, { status: e.target.value })}
          className={`px-2 py-1 text-white text-xs rounded ${getStatusColor(
            task.status
          )} border-none outline-none cursor-pointer`}
        >
          <option value="todo">À faire</option>
          <option value="in-progress">En cours</option>
          <option value="completed">Terminé</option>
        </select>
      </div>
    </div>
  );

  const KanbanColumn = ({ status, title, tasks }) => (
    <div className="bg-gray-50 rounded-lg p-4 min-h-96">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-gray-700 flex items-center gap-2">
          <div
            className={`w-3 h-3 rounded-full ${getStatusColor(status)}`}
          ></div>
          {title}
        </h3>
        <span className="bg-gray-200 text-gray-600 px-2 py-1 rounded-full text-sm">
          {tasks.length}
        </span>
      </div>
      <div className="space-y-3">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Check className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">TaskFlow</h1>
            </div>

            <div className="flex items-center gap-4">
              <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg">
                <Bell className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg">
                <Settings className="w-5 h-5" />
              </button>
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-semibold">JD</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Total des tâches
                </p>
                <p className="text-3xl font-bold text-gray-900">
                  {taskStats.total}
                </p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <BarChart3 className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Terminées</p>
                <p className="text-3xl font-bold text-green-600">
                  {taskStats.completed}
                </p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <Check className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">En cours</p>
                <p className="text-3xl font-bold text-blue-600">
                  {taskStats.inProgress}
                </p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">À faire</p>
                <p className="text-3xl font-bold text-gray-600">
                  {taskStats.todo}
                </p>
              </div>
              <div className="p-3 bg-gray-100 rounded-full">
                <Calendar className="w-6 h-6 text-gray-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              <div className="relative">
                <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Rechercher des tâches..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none w-full sm:w-64"
                />
              </div>

              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              >
                <option value="all">Toutes les catégories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <select
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              >
                <option value="all">Toutes les priorités</option>
                <option value="high">Haute</option>
                <option value="medium">Moyenne</option>
                <option value="low">Basse</option>
              </select>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setActiveView("list")}
                className={`px-4 py-2 rounded-lg ${
                  activeView === "list"
                    ? "bg-blue-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Liste
              </button>
              <button
                onClick={() => setActiveView("board")}
                className={`px-4 py-2 rounded-lg ${
                  activeView === "board"
                    ? "bg-blue-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Kanban
              </button>
              <button
                onClick={() => setShowAddTask(true)}
                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 font-medium"
              >
                <Plus className="w-5 h-5" />
                Nouvelle tâche
              </button>
            </div>
          </div>
        </div>

        {/* Task Views */}
        {activeView === "list" ? (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="space-y-4">
              {filteredTasks.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
              {filteredTasks.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-500">Aucune tâche trouvée.</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <KanbanColumn
              status="todo"
              title="À faire"
              tasks={filteredTasks.filter((t) => t.status === "todo")}
            />
            <KanbanColumn
              status="in-progress"
              title="En cours"
              tasks={filteredTasks.filter((t) => t.status === "in-progress")}
            />
            <KanbanColumn
              status="completed"
              title="Terminé"
              tasks={filteredTasks.filter((t) => t.status === "completed")}
            />
          </div>
        )}
      </div>

      {/* Add Task Modal */}
      {showAddTask && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Nouvelle tâche
            </h2>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Titre de la tâche"
                value={newTask.title}
                onChange={(e) =>
                  setNewTask({ ...newTask, title: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />

              <textarea
                placeholder="Description"
                value={newTask.description}
                onChange={(e) =>
                  setNewTask({ ...newTask, description: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none h-20"
              />

              <select
                value={newTask.category}
                onChange={(e) =>
                  setNewTask({ ...newTask, category: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <select
                value={newTask.priority}
                onChange={(e) =>
                  setNewTask({ ...newTask, priority: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              >
                <option value="low">Basse</option>
                <option value="medium">Moyenne</option>
                <option value="high">Haute</option>
              </select>

              <input
                type="date"
                value={newTask.dueDate}
                onChange={(e) =>
                  setNewTask({ ...newTask, dueDate: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />

              <input
                type="text"
                placeholder="Assigné à"
                value={newTask.assignee}
                onChange={(e) =>
                  setNewTask({ ...newTask, assignee: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowAddTask(false)}
                className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg"
              >
                Annuler
              </button>
              <button
                onClick={addTask}
                className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg"
              >
                Créer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskManager;
