"use client";

import { useEffect, useRef } from "react";

interface FilePreviewImageProps {
  file: File;
  alt: string;
  className?: string;
}

/**
 * 업로드 전 로컬 파일 미리보기
 * blob URL은 effect 안에서 만들고 cleanup에서 해제해 메모리 누수를 막는다
 * (렌더링 중에 만들면 리렌더링마다 해제되지 않는 URL이 쌓인다)
 */
export function FilePreviewImage({
  file,
  alt,
  className,
}: FilePreviewImageProps) {
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const url = URL.createObjectURL(file);
    if (imgRef.current) imgRef.current.src = url;
    return () => URL.revokeObjectURL(url);
  }, [file]);

  // blob URL은 next/image가 최적화하지 않으므로 일반 img를 사용한다
  // eslint-disable-next-line @next/next/no-img-element
  return <img ref={imgRef} alt={alt} className={className} />;
}
