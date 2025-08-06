import { backendApi } from '@/services/api';

export const getBookmarksApi = () => {
  return backendApi.get<any[]>('/mypage/bookmarks');
};

export const addBookmarkApi = (tokenId: number) => {
  return backendApi.post('/mypage/bookmarks', { token_id: tokenId });
};

export const removeBookmarkApi = (tokenId: number) => {
  return backendApi.delete(`/mypage/bookmarks/${tokenId}`);
};
