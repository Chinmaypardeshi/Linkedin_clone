import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MessageCircle, Repeat2, Send, Image, Briefcase, FileText } from 'lucide-react';
import api from '../api/axios';
import { INITIAL_POSTS } from '../data/mockData';
import type { Post } from '../types';

interface ApiPostRow {
  id: number | string;
  author_id?: number | string;
  author_name?: string;
  content: string;
  likes_count?: number;
  comments_count?: number;
  created_at?: string;
}

export default function Feed() {
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const [draft, setDraft] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [openComments, setOpenComments] = useState<Record<string, boolean>>({});
  const [commentsByPost, setCommentsByPost] = useState<Record<string, string[]>>({
    '1': ['Nice optimization!', 'Did you index on created_at as well?'],
  });
  const [commentInput, setCommentInput] = useState<Record<string, string>>({});

  const storedUser = (() => {
    try {
      return JSON.parse(localStorage.getItem('user') || 'null') as {
        name?: string;
        role?: string;
      } | null;
    } catch {
      return null;
    }
  })();

  useEffect(() => {
    let active = true;
    api
      .get<ApiPostRow[]>('/posts')
      .then((res) => {
        if (!active || !Array.isArray(res.data) || res.data.length === 0) return;
        const mapped: Post[] = res.data.map((row) => ({
          id: String(row.id),
          authorId: String(row.author_id ?? 'u'),
          authorName: row.author_name || 'Member',
          authorHeadline: 'InClone Member',
          content: row.content,
          createdAt: row.created_at ? new Date(row.created_at).toLocaleString() : 'Just now',
          likesCount: row.likes_count ?? 0,
          commentsCount: row.comments_count ?? 0,
        }));
        setPosts(mapped);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleCreatePost = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    setStatusMsg('');

    try {
      const res = await api.post<ApiPostRow>('/posts', { content: trimmed });
      const created: Post = {
        id: String(res.data.id),
        authorId: String(res.data.author_id ?? 'me'),
        authorName: storedUser?.name || 'Chinmay Pardeshi',
        authorHeadline: 'Full Stack & Backend Developer | Java, Spring Boot, React, Node.js',
        content: res.data.content,
        createdAt: 'Just now',
        likesCount: res.data.likes_count ?? 0,
        commentsCount: res.data.comments_count ?? 0,
      };
      setPosts((prev) => [created, ...prev]);
      setDraft('');
    } catch {
      setStatusMsg('Sign in first (/login) to save new posts to PostgreSQL.');
    }
  };

  const toggleLike = async (postId: string) => {
    const alreadyLiked = Boolean(likedIds[postId]);
    setLikedIds((prev) => ({ ...prev, [postId]: !alreadyLiked }));
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? { ...post, likesCount: post.likesCount + (alreadyLiked ? -1 : 1) }
          : post
      )
    );

    if (!alreadyLiked && /^\d+$/.test(postId)) {
      try {
        const res = await api.post<{ id: number; likes_count: number }>(`/posts/${postId}/like`);
        setPosts((prev) =>
          prev.map((post) =>
            post.id === postId ? { ...post, likesCount: res.data.likes_count } : post
          )
        );
      } catch {}
    }
  };

  const toggleCommentBox = (postId: string) => {
    setOpenComments((prev) => ({ ...prev, [postId]: !prev[postId] }));
  };

  const handleAddComment = (postId: string, e: FormEvent) => {
    e.preventDefault();
    const text = (commentInput[postId] || '').trim();
    if (!text) return;

    setCommentsByPost((prev) => ({
      ...prev,
      [postId]: [...(prev[postId] || []), text],
    }));
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId ? { ...post, commentsCount: post.commentsCount + 1 } : post
      )
    );
    setCommentInput((prev) => ({ ...prev, [postId]: '' }));
  };

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
      <aside className="md:col-span-3">
        <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
          <div className="h-14 bg-blue-700" />
          <div className="px-4 pb-4">
            <div className="-mt-7 mb-2 flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-blue-100 text-lg font-bold text-blue-700">
              {(storedUser?.name || 'CP')
                .split(' ')
                .map((s) => s[0])
                .slice(0, 2)
                .join('')}
            </div>
            <h2 className="font-semibold text-slate-900">
              {storedUser?.name || 'Chinmay Pardeshi'}
            </h2>
            <p className="mt-0.5 text-xs text-slate-600">
              Full Stack & Backend Developer | Java, React, Node.js
            </p>
            <div className="mt-3 border-t border-slate-100 pt-3 text-xs text-slate-600">
              <div className="flex justify-between py-1">
                <span>Profile viewers</span>
                <span className="font-semibold text-blue-700">48</span>
              </div>
              <div className="flex justify-between py-1">
                <span>Connections</span>
                <span className="font-semibold text-blue-700">312</span>
              </div>
            </div>
          </div>
        </div>
      </aside>

      <section className="space-y-4 md:col-span-6">
        <form
          onSubmit={handleCreatePost}
          className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
        >
          <textarea
            rows={3}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Start a post..."
            className="w-full resize-none rounded-md border border-slate-200 bg-slate-50 p-3 text-sm outline-none focus:border-blue-600 focus:bg-white"
          />
          {statusMsg && (
            <p className="mt-2 text-xs text-amber-700">
              {statusMsg}{' '}
              <Link to="/login" className="font-semibold underline">
                Go to Login
              </Link>
            </p>
          )}
          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center gap-4 text-xs text-slate-600">
              <span className="flex items-center gap-1">
                <Image size={16} className="text-blue-600" /> Media
              </span>
              <span className="flex items-center gap-1">
                <FileText size={16} className="text-amber-600" /> Doc
              </span>
              <span className="flex items-center gap-1">
                <Briefcase size={16} className="text-purple-600" /> Job
              </span>
            </div>
            <button
              type="submit"
              className="rounded-full bg-blue-700 px-4 py-1.5 text-sm font-medium text-white hover:bg-blue-800 disabled:opacity-50"
              disabled={!draft.trim()}
            >
              Post
            </button>
          </div>
        </form>

        {posts.map((post) => {
          const isLiked = Boolean(likedIds[post.id]);
          const isCommentOpen = Boolean(openComments[post.id]);
          const postComments = commentsByPost[post.id] || [];

          return (
            <article
              key={post.id}
              className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-200 text-sm font-semibold text-slate-700">
                  {post.authorName
                    .split(' ')
                    .map((part) => part[0])
                    .slice(0, 2)
                    .join('')}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">{post.authorName}</h3>
                  <p className="text-xs text-slate-500">{post.authorHeadline}</p>
                  <p className="text-xs text-slate-400">{post.createdAt}</p>
                </div>
              </div>

              <p className="mt-3 whitespace-pre-line text-sm text-slate-800">{post.content}</p>

              <div className="mt-3 flex items-center justify-between border-b border-slate-100 pb-2 text-xs text-slate-500">
                <span>{post.likesCount} likes</span>
                <span>{post.commentsCount} comments</span>
              </div>

              <div className="mt-2 flex items-center justify-around text-xs font-medium text-slate-600">
                <button
                  type="button"
                  onClick={() => toggleLike(post.id)}
                  className={`flex items-center gap-1.5 rounded px-3 py-1.5 hover:bg-slate-100 ${
                    isLiked ? 'text-blue-700' : ''
                  }`}
                >
                  <Heart size={16} fill={isLiked ? 'currentColor' : 'none'} />
                  <span>Like</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleCommentBox(post.id)}
                  className="flex items-center gap-1.5 rounded px-3 py-1.5 hover:bg-slate-100"
                >
                  <MessageCircle size={16} />
                  <span>Comment</span>
                </button>
                <button
                  type="button"
                  className="flex items-center gap-1.5 rounded px-3 py-1.5 hover:bg-slate-100"
                >
                  <Repeat2 size={16} />
                  <span>Repost</span>
                </button>
                <button
                  type="button"
                  className="flex items-center gap-1.5 rounded px-3 py-1.5 hover:bg-slate-100"
                >
                  <Send size={16} />
                  <span>Send</span>
                </button>
              </div>

              {isCommentOpen && (
                <div className="mt-3 border-t border-slate-100 pt-3">
                  <form onSubmit={(e) => handleAddComment(post.id, e)} className="flex gap-2">
                    <input
                      type="text"
                      value={commentInput[post.id] || ''}
                      onChange={(e) =>
                        setCommentInput((prev) => ({ ...prev, [postId]: e.target.value }))
                      }
                      placeholder="Write a comment..."
                      className="flex-1 rounded-full border border-slate-300 px-3 py-1.5 text-xs outline-none focus:border-blue-600"
                    />
                    <button
                      type="submit"
                      className="rounded-full bg-blue-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-800"
                    >
                      Reply
                    </button>
                  </form>
                  {postComments.length > 0 && (
                    <ul className="mt-2.5 space-y-1.5">
                      {postComments.map((c, idx) => (
                        <li
                          key={idx}
                          className="rounded bg-slate-50 px-3 py-1.5 text-xs text-slate-700"
                        >
                          {c}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </section>

      <aside className="md:col-span-3">
        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-900">Suggested to connect</h2>
          <ul className="mt-3 space-y-3 text-xs">
            <li className="flex items-center justify-between gap-2">
              <div>
                <p className="font-semibold text-slate-800">Siddharth Joshi</p>
                <p className="text-slate-500">SDE · Distributed Systems</p>
              </div>
              <button
                type="button"
                className="rounded-full border border-blue-700 px-3 py-1 font-medium text-blue-700 hover:bg-blue-50"
              >
                Connect
              </button>
            </li>
            <li className="flex items-center justify-between gap-2">
              <div>
                <p className="font-semibold text-slate-800">Meera Nair</p>
                <p className="text-slate-500">Technical Recruiter</p>
              </div>
              <button
                type="button"
                className="rounded-full border border-blue-700 px-3 py-1 font-medium text-blue-700 hover:bg-blue-50"
              >
                Connect
              </button>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
