import React, { useEffect, useState, useCallback } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Modal } from '../../components/ui/Modal';
import { Button } from '../../components/ui/Button';
import { useToast } from '../../hooks/useToast';
import { useResearchActiveProject } from '../../context/ResearchActiveProjectContext';
import { researchService } from '../../services/researchService';
import type { ResearchTask, TaskStatus } from '../../types/research';

export default function TaskManagement() {
  const toast = useToast();
  const { activeProjectId, activeProject } = useResearchActiveProject();
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [tasks, setTasks] = useState<ResearchTask[]>([]);
  const [newTitle, setNewTitle] = useState('');
  const [newPriority, setNewPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [newDueDate, setNewDueDate] = useState('');

  const loadTasks = useCallback(async () => {
    if (!activeProjectId) {
      setTasks([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const list = await researchService.listProjectTasks(activeProjectId);
      setTasks(Array.isArray(list) ? list : []);
    } catch (err) {
      console.warn('Failed to load project tasks:', err);
    } finally {
      setLoading(false);
    }
  }, [activeProjectId]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeProjectId) {
      toast.error('Please select or create a research project first');
      return;
    }
    if (!newTitle.trim()) return;
    try {
      const created = await researchService.createTask(activeProjectId, {
        title: newTitle.trim(),
        priority: newPriority,
        dueDate: newDueDate || undefined,
        status: 'todo',
      });
      setTasks((prev) => [created, ...prev]);
      setNewTitle('');
      setNewDueDate('');
      setShowTaskModal(false);
      toast.success('Research task created');
    } catch (err: any) {
      toast.error(err?.message || 'Failed to create task');
    }
  };

  const handleStatusChange = async (taskId: string, nextStatus: TaskStatus) => {
    if (!activeProjectId) return;
    try {
      const updated = await researchService.updateTask(taskId, { status: nextStatus });
      setTasks((prev) => prev.map((t) => (t.id === taskId ? updated : t)));
      toast.success('Task status updated');
    } catch {
      toast.error('Failed to update task');
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    if (!activeProjectId) return;
    try {
      await researchService.deleteTask(taskId);
      setTasks((prev) => prev.filter((t) => t.id !== taskId));
      toast.info('Task deleted');
    } catch {
      toast.error('Failed to delete task');
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-64px)] bg-white relative">
      <Modal isOpen={showTaskModal} onClose={() => setShowTaskModal(false)} title="Create Research Task">
        <form onSubmit={handleCreateTask} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Task Title</label>
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="e.g. Synthesize 12 transformer papers"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 outline-none focus:border-sky-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Priority</label>
              <select
                value={newPriority}
                onChange={(e) => setNewPriority(e.target.value as 'low' | 'medium' | 'high')}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Due Date</label>
              <input
                type="date"
                value={newDueDate}
                onChange={(e) => setNewDueDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" size="sm" onClick={() => setShowTaskModal(false)}>
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Save Task
            </Button>
          </div>
        </form>
      </Modal>

      <div className="w-56 bg-white border-r border-[#e2edf7] flex flex-col flex-shrink-0 hidden md:flex">
        <div className="bg-[#1c3352] text-white px-4 py-3 flex justify-between items-center text-xs font-extrabold">
          <span className="truncate">{activeProject?.title || 'Project Tasks'}</span>
          <button onClick={() => setShowTaskModal(true)} className="hover:text-sky-300 font-bold text-sm cursor-pointer">
            +
          </button>
        </div>

        <div className="p-2 space-y-1">
          <div className="px-3 py-2 text-xs font-bold bg-[#d0e3f7] text-[#1c3352] rounded-xl">
            All Tasks ({tasks.length})
          </div>
        </div>
      </div>

      <div className="flex-1 p-6 overflow-y-auto bg-white">
        <div className="bg-white border border-[#e2edf7] rounded-3xl shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-semibold text-slate-700">
              <thead className="bg-white text-slate-700 font-bold border-b border-[#e2edf7] text-xs">
                <tr>
                  <th className="p-4 pl-6 font-extrabold">Activity</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Due date</th>
                  <th className="p-4">Priority</th>
                  <th className="p-4 text-right pr-6">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2edf7]">
                {loading ? (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-slate-400">
                      Loading project tasks...
                    </td>
                  </tr>
                ) : tasks.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-slate-400">
                      {activeProjectId
                        ? 'No tasks in this research project yet.'
                        : 'Select an active research project to manage tasks.'}
                    </td>
                  </tr>
                ) : (
                  tasks.map((t) => (
                    <tr key={t.id} className="hover:bg-slate-50 transition-colors">
                      <td className="p-4 pl-6 font-bold text-slate-800">{t.title}</td>
                      <td className="p-4">
                        <select
                          value={t.status}
                          onChange={(e) => handleStatusChange(t.id, e.target.value as TaskStatus)}
                          className="px-2 py-1 rounded-lg border border-slate-200 bg-white text-xs font-semibold"
                        >
                          <option value="todo">To Do</option>
                          <option value="in_progress">In Progress</option>
                          <option value="review">In Review</option>
                          <option value="done">Done</option>
                        </select>
                      </td>
                      <td className="p-4 text-slate-500">
                        {t.dueDate ? new Date(t.dueDate).toLocaleDateString() : '—'}
                      </td>
                      <td className="p-4 font-bold uppercase text-[11px] text-sky-700">{t.priority}</td>
                      <td className="p-4 text-right pr-6">
                        <button
                          type="button"
                          onClick={() => handleDeleteTask(t.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                          title="Delete task"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div
            onClick={() => setShowTaskModal(true)}
            className="p-4 pl-6 border-t border-[#e2edf7] flex items-center gap-2 text-slate-500 hover:text-[#3f88c5] cursor-pointer text-xs font-bold transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Create task</span>
          </div>
        </div>
      </div>
    </div>
  );
}
