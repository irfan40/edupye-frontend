import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Star } from 'lucide-react';
import { useToast } from '../../hooks/useToast';
import { Button } from '../../components/ui/Button';
import { researchService } from '../../services/researchService';
import type { ResearchPaper, ResearchFolder } from '../../types/research';

export default function Bookmarks() {
  const toast = useToast();
  const navigate = useNavigate();
  const [viewState, setViewState] = useState<'list' | 'folders'>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [folders, setFolders] = useState<ResearchFolder[]>([]);
  const [bookmarkItems, setBookmarkItems] = useState<ResearchPaper[]>([]);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [papers, folderList] = await Promise.all([
        researchService.getLibraryPapers({ isStarred: true }),
        researchService.listFolders(),
      ]);
      setBookmarkItems(Array.isArray(papers) ? papers : []);
      setFolders(Array.isArray(folderList) ? folderList : []);
    } catch (err) {
      console.warn('Failed to load research bookmarks:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleAddFolder = async () => {
    const name = window.prompt('Enter new bookmark folder name:');
    if (!name || !name.trim()) return;
    try {
      const created = await researchService.createFolder({ name: name.trim() });
      setFolders((prev) => [created, ...prev]);
      toast.success(`Created folder "${created.name}"`);
      setViewState('folders');
    } catch (err: any) {
      toast.error(err?.message || 'Could not create folder');
    }
  };

  const handleRemoveBookmark = async (paperId: string) => {
    try {
      await researchService.toggleBookmarkPaper(paperId);
      setBookmarkItems((prev) => prev.filter((p) => p.id !== paperId));
      toast.info('Removed from bookmarks');
    } catch {
      toast.error('Failed to update bookmark');
    }
  };

  const filteredBookmarks = bookmarkItems.filter((item) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      (item.title || '').toLowerCase().includes(q) ||
      (item.authors || []).some((a: string) => a.toLowerCase().includes(q))
    );
  });

  const filteredFolders = folders.filter((f) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (f.name || '').toLowerCase().includes(q);
  });

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-6 bg-white min-h-screen">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-extrabold text-[#111827] tracking-tight">
          {viewState === 'folders' ? 'All Book Marks' : 'Book Marks'}
        </h1>
        <div className="flex items-center gap-4 text-slate-500 text-xs font-bold">
          <button
            onClick={loadData}
            className="flex items-center gap-1.5 hover:text-slate-800 cursor-pointer"
          >
            <span className="font-semibold">Refresh</span>
          </button>
          <button
            onClick={() => setViewState(viewState === 'list' ? 'folders' : 'list')}
            className={`p-1 transition-colors cursor-pointer ${viewState === 'folders' ? 'text-[#0091ff]' : 'hover:text-slate-800'}`}
            title="Toggle View"
          >
            <span className="text-sm font-extrabold">▤</span>
          </button>
        </div>
      </div>

      <div className="relative w-full">
        <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-4 w-4 text-[#8ba3c1]" />
        </span>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search bookmarks..."
          className="w-full pl-11 pr-4 py-3 border-none rounded-xl text-sm bg-[#e3edf7] text-[#264973] focus:outline-none focus:ring-2 focus:ring-[#3f88c5]/30"
        />
      </div>

      {loading ? (
        <div className="py-12 text-center text-xs font-semibold text-slate-500">
          Loading bookmarked papers and folders...
        </div>
      ) : viewState === 'list' ? (
        <div className="space-y-6">
          <div>
            <Button size="sm" onClick={handleAddFolder} leftIcon={<Plus className="w-4 h-4 stroke-[3]" />}>
              New Folder
            </Button>
          </div>

          {filteredBookmarks.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 p-8 text-center text-xs text-slate-500">
              No bookmarked papers yet. Star papers in your Research Library or Discover to see them here.
            </div>
          ) : (
            <div className="space-y-3">
              {filteredBookmarks.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 p-3 rounded-xl border border-slate-100 hover:border-sky-200 hover:bg-sky-50/30 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => navigate('/research/library')}
                    className="flex items-center gap-3 text-left text-slate-800 hover:text-[#0091ff] cursor-pointer min-w-0 flex-1"
                  >
                    <span className="text-[#264973] font-extrabold text-base shrink-0">↗</span>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[#111827] truncate">{item.title}</div>
                      {item.authors?.length > 0 && (
                        <div className="text-xs text-slate-500 truncate">
                          {item.authors.join(', ')} {item.year ? `• ${item.year}` : ''}
                        </div>
                      )}
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRemoveBookmark(item.id)}
                    title="Remove Bookmark"
                    className="p-1.5 text-amber-500 hover:text-rose-500 cursor-pointer shrink-0"
                  >
                    <Star className="w-4 h-4 fill-amber-400" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {filteredFolders.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 p-8 text-center text-xs text-slate-500">
              No research folders created yet.
            </div>
          ) : (
            <div className="space-y-4 pt-2">
              {filteredFolders.map((f) => (
                <div
                  key={f.id}
                  onClick={() => navigate('/research/library')}
                  className="flex items-center gap-5 cursor-pointer group"
                >
                  <div className="w-14 h-12 bg-[#d0e3f7] group-hover:bg-[#c1d9f4] rounded-xl flex flex-col justify-between p-2 shadow-2xs transition-colors relative">
                    <span className="text-xs font-extrabold text-[#264973]">📁</span>
                    <span className="text-[10px] font-extrabold text-[#264973] self-end">
                      {(f as any).paperCount ?? (f as any).itemCount ?? 0}
                    </span>
                  </div>
                  <span className="text-base font-bold text-[#111827] group-hover:text-[#0091ff] transition-colors">
                    {f.name}
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="pt-2 flex items-center gap-4">
            <Button size="sm" onClick={handleAddFolder} leftIcon={<Plus className="w-4 h-4 stroke-[3]" />}>
              New Folder
            </Button>
            <button
              onClick={() => setViewState('list')}
              className="text-xs font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              View Bookmarks List
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
