'use client';

import { useState, useEffect, useCallback } from 'react';

interface Task {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState('');
  const [sessionActive, setSessionActive] = useState(false);
  const [sessionTime, setSessionTime] = useState(25 * 60); // 25 minutes in seconds
  const [timeRemaining, setTimeRemaining] = useState(sessionTime);
  const [buddyMessage, setBuddyMessage] = useState('Ready to focus? Start a body doubling session!');

  const buddyMessages = [
    "You're doing great! Keep going! 💪",
    "I'm right here with you. One task at a time.",
    "Focus on just this moment. You've got this!",
    "Remember: progress, not perfection.",
    "Take a deep breath. You're making progress.",
    "Small steps lead to big achievements!",
    "I believe in you. Let's keep going!",
    "You're not alone in this. I'm here.",
    "Every minute of focus counts!",
    "You're building momentum. Nice work!",
  ];

  const rotateBuddyMessage = useCallback(() => {
    const randomIndex = Math.floor(Math.random() * buddyMessages.length);
    setBuddyMessage(buddyMessages[randomIndex]);
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    let messageInterval: NodeJS.Timeout | null = null;

    if (sessionActive && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining((prev) => prev - 1);
      }, 1000);

      // Rotate buddy message every 2 minutes
      messageInterval = setInterval(rotateBuddyMessage, 120000);
    } else if (timeRemaining === 0) {
      setSessionActive(false);
      setBuddyMessage("Session complete! Great job! Take a break. 🎉");
    }

    return () => {
      if (interval) clearInterval(interval);
      if (messageInterval) clearInterval(messageInterval);
    };
  }, [sessionActive, timeRemaining, rotateBuddyMessage]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startSession = () => {
    setSessionActive(true);
    setTimeRemaining(sessionTime);
    rotateBuddyMessage();
  };

  const pauseSession = () => {
    setSessionActive(false);
    setBuddyMessage("Session paused. Take your time, I'll be here when you're ready.");
  };

  const resetSession = () => {
    setSessionActive(false);
    setTimeRemaining(sessionTime);
    setBuddyMessage('Ready to focus? Start a body doubling session!');
  };

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;

    const task: Task = {
      id: Date.now().toString(),
      text: newTask.trim(),
      completed: false,
      createdAt: new Date(),
    };

    setTasks([...tasks, task]);
    setNewTask('');
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const setSessionDuration = (minutes: number) => {
    const seconds = minutes * 60;
    setSessionTime(seconds);
    if (!sessionActive) {
      setTimeRemaining(seconds);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Buddy Avatar and Message */}
      <div className="bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 rounded-2xl p-6 mb-8 text-center">
        <div className="text-6xl mb-4">🤝</div>
        <p className="text-lg text-gray-700 dark:text-gray-300 font-medium">
          {buddyMessage}
        </p>
      </div>

      {/* Timer Section */}
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 text-center">
          Focus Session
        </h2>

        {/* Session Duration Options */}
        <div className="flex justify-center gap-2 mb-4">
          {[15, 25, 45, 60].map((mins) => (
            <button
              key={mins}
              onClick={() => setSessionDuration(mins)}
              className={`px-3 py-1 rounded-full text-sm transition-colors ${
                sessionTime === mins * 60
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
              disabled={sessionActive}
            >
              {mins} min
            </button>
          ))}
        </div>

        {/* Timer Display */}
        <div className="text-6xl font-mono font-bold text-center text-purple-600 dark:text-purple-400 mb-6">
          {formatTime(timeRemaining)}
        </div>

        {/* Timer Controls */}
        <div className="flex justify-center gap-4">
          {!sessionActive ? (
            <button
              onClick={startSession}
              className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg transition-colors"
            >
              Start Session
            </button>
          ) : (
            <button
              onClick={pauseSession}
              className="px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold rounded-lg transition-colors"
            >
              Pause
            </button>
          )}
          <button
            onClick={resetSession}
            className="px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white font-semibold rounded-lg transition-colors"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Task List Section */}
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          What are you working on?
        </h2>

        {/* Add Task Form */}
        <form onSubmit={addTask} className="flex gap-2 mb-4">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Add a task..."
            className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg transition-colors"
          >
            Add
          </button>
        </form>

        {/* Task List */}
        <ul className="space-y-2">
          {tasks.length === 0 ? (
            <li className="text-gray-500 dark:text-gray-400 text-center py-4">
              No tasks yet. Add one above to get started!
            </li>
          ) : (
            tasks.map((task) => (
              <li
                key={task.id}
                className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg group"
              >
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  className="w-5 h-5 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                />
                <span
                  className={`flex-1 ${
                    task.completed
                      ? 'line-through text-gray-400 dark:text-gray-500'
                      : 'text-gray-900 dark:text-white'
                  }`}
                >
                  {task.text}
                </span>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-600 transition-opacity"
                >
                  ✕
                </button>
              </li>
            ))
          )}
        </ul>

        {tasks.length > 0 && (
          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 text-sm text-gray-500 dark:text-gray-400">
            {tasks.filter(t => t.completed).length} of {tasks.length} tasks completed
          </div>
        )}
      </div>

      {/* Tips Section */}
      <div className="mt-8 bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-300 mb-3">
          💡 Body Doubling Tips
        </h3>
        <ul className="space-y-2 text-blue-800 dark:text-blue-200 text-sm">
          <li>• Body doubling means working alongside someone - even virtually!</li>
          <li>• The presence of another person can help maintain focus</li>
          <li>• Start with shorter sessions and build up over time</li>
          <li>• It's okay to take breaks - they help maintain productivity</li>
          <li>• Celebrate small wins along the way!</li>
        </ul>
      </div>
    </div>
  );
}
