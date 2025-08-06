import { useState, useEffect } from 'react';
import { isAxiosError } from 'axios';
import { addBookmarkApi, getBookmarksApi, removeBookmarkApi } from '../api/bookmarkApi';

interface UseBookmarkResult {
  isLoading: boolean;
  isSuccess: boolean;
  isError: boolean;
  addBookmark: (token_id: number) => Promise<void>;
  removeBookmark: (token_id: number) => Promise<boolean>;
  getBookmarks: () => Promise<any[]>;
  isBookmarked: (token_id: number) => boolean;
  isLoggedIn: () => boolean;
}

let cachedBookmarks: any[] = [];
let lastFetchTime: number = 0;
const CACHE_DURATION = 5 * 60 * 1000;

export function useBookmark(): UseBookmarkResult {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);
  const [bookmarks, setBookmarks] = useState<any[]>(cachedBookmarks);

  const isLoggedIn = (): boolean => {
    if (typeof window === 'undefined') return false;
    const accessToken = localStorage.getItem('access_token');
    const user = localStorage.getItem('google_user');
    return !!accessToken && !!user;
  };

  useEffect(() => {
    if (cachedBookmarks.length > 0) {
      setBookmarks(cachedBookmarks);
    }
  }, []);

  const addBookmark = async (token_id: number) => {
    if (!isLoggedIn()) {
      console.warn('로그인이 필요한 기능입니다.');
      return;
    }
    if (isBookmarked(token_id)) {
      console.log('이미 북마크된 항목입니다.');
      return;
    }

    const originalBookmarks = [...cachedBookmarks];
    const newBookmark = { token_id };
    cachedBookmarks = [...cachedBookmarks, newBookmark];
    setBookmarks(cachedBookmarks);

    setIsLoading(true);
    setIsSuccess(false);
    setIsError(false);

    try {
      await addBookmarkApi(token_id);
      setIsSuccess(true);
    } catch (e) {
      console.error('북마크 추가 실패:', e);
      if (isAxiosError(e) && e.response?.status === 409) {
        console.log('이미 북마크된 항목입니다. (서버에서 확인됨)');
        setIsSuccess(true);
        return;
      }
      cachedBookmarks = originalBookmarks;
      setBookmarks(cachedBookmarks);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  const removeBookmark = async (token_id: number): Promise<boolean> => {
    if (!isLoggedIn()) {
      console.warn('로그인이 필요한 기능입니다.');
      return false;
    }
    if (!isBookmarked(token_id)) {
      console.log('북마크되지 않은 항목입니다.');
      return true;
    }

    const originalBookmarks = [...cachedBookmarks];
    cachedBookmarks = cachedBookmarks.filter(bookmark => bookmark.token_id !== token_id);
    setBookmarks(cachedBookmarks);

    setIsLoading(true);
    setIsSuccess(false);
    setIsError(false);

    try {
      await removeBookmarkApi(token_id);
      setIsSuccess(true);
      return true;
    } catch (e) {
      console.error('북마크 삭제 실패:', e);
      if (isAxiosError(e) && e.response?.status === 404) {
        console.log('이미 삭제된 북마크입니다. (서버에서 확인됨)');
        setIsSuccess(true);
        return true;
      }
      cachedBookmarks = originalBookmarks;
      setBookmarks(cachedBookmarks);
      setIsError(true);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const getBookmarks = async (): Promise<any[]> => {
    if (!isLoggedIn()) {
      console.warn('로그인이 필요한 기능입니다.');
      return [];
    }
    const now = Date.now();
    if (cachedBookmarks.length > 0 && (now - lastFetchTime) < CACHE_DURATION) {
      return cachedBookmarks;
    }

    try {
      const response = await getBookmarksApi();
      const bookmarks = Array.isArray(response) ? response : [];
      cachedBookmarks = bookmarks;
      lastFetchTime = now;
      setBookmarks(bookmarks);
      return bookmarks;
    } catch (e) {
      if (isAxiosError(e) && e.response?.status === 401) {
        console.warn('인증이 필요합니다. 다시 로그인해주세요.');
      } else {
        console.error('북마크 목록 가져오기 실패:', e);
      }
      return cachedBookmarks;
    }
  };

  const isBookmarked = (token_id: number): boolean => {
    return cachedBookmarks.some(bookmark => bookmark.token_id === token_id);
  };

  useEffect(() => {
    const handleAuthChange = () => {
      if (!isLoggedIn()) {
        cachedBookmarks = [];
        setBookmarks([]);
      }
    };
    window.addEventListener('auth-change', handleAuthChange);
    return () => {
      window.removeEventListener('auth-change', handleAuthChange);
    };
  }, []);

  return { 
    isLoading, 
    isSuccess, 
    isError, 
    addBookmark, 
    removeBookmark, 
    getBookmarks, 
    isBookmarked,
    isLoggedIn 
  };
}
