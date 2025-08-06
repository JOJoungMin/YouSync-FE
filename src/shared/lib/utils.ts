import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// 기존 utils 함수들을 여기로 이동
export * from "./delayPlay"
export * from "./encodeWav"
export * from "./extractYoutubeVideoId"
export * from "./mergeWavBlobs" 