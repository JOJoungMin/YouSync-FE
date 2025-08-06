import React, { useEffect, useState } from 'react';
import { BookmarkIcon } from '@heroicons/react/24/solid';
import { useBookmark } from '../model/useBookmark';

interface BookmarkButtonProps {
  tokenId: number;
}

export const BookmarkButton: React.FC<BookmarkButtonProps> = ({ tokenId }) => {
  const { isLoading, addBookmark, removeBookmark, getBookmarks, isLoggedIn, isBookmarked } = useBookmark();
  const [bookmarked, setBookmarked] = useState(false);

  useEffect(() => {
    if (isLoggedIn()) {
      getBookmarks().then(() => {
        setBookmarked(isBookmarked(tokenId));
      });
    }
  }, [isLoggedIn, tokenId, getBookmarks, isBookmarked]);

  const handleBookmarkClick = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isLoggedIn()) {
      alert('북마크 기능은 로그인 후 이용 가능합니다.');
      return;
    }

    if (bookmarked) {
      const success = await removeBookmark(tokenId);
      if (success) setBookmarked(false);
    } else {
      await addBookmark(tokenId);
      setBookmarked(true);
    }
  };

  return (
    <button
      onClick={handleBookmarkClick}
      disabled={isLoading}
      className={`flex items-center gap-2 px-4 py-3 rounded-full text-white font-bold shadow-lg transition-all duration-200 focus:outline-none ${
        isLoading
          ? 'bg-gray-500 cursor-not-allowed'
          : bookmarked
            ? 'bg-yellow-500 hover:bg-yellow-600'
            : 'bg-gray-600 hover:bg-gray-700'
      }`}
      title={isLoggedIn() ? (bookmarked ? '북마크 삭제' : '북마크 추가') : '로그인 필요'}
    >
      <BookmarkIcon className="w-5 h-5" />
      {bookmarked ? '북마크됨' : '북마크'}
    </button>
  );
};
