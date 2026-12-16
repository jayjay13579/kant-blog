// 클라이언트(사용자) 버튼 클릭시 실행, 클라이언트 컴포넌트 명시
"use client";

import { useActionState } from "react";
import { DeletePost } from "@/app/posts/action";

// 상세 페이지에서 삭제할 게시글 id값 (props로 전달)
export default function DeletePostForm({ id }: { id: number }) {
  const [state, formAction, pending] = useActionState(DeletePost, "");
  return (
    <form action={formAction}>
      {/* 삭제 대상 글 번호를 서버로 전달 */}
      <input type="hidden" name="id" value={id} />
      {/* pending값이 true면 disabled, 중복 실행 방지 */}
      <button type="submit" disabled={pending}>
        {pending ? "삭제 중..." : "삭제"}
      </button>
      <p>{state}</p>
    </form>
  );
}
