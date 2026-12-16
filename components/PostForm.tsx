"use client";

import { useActionState } from "react";
import type { Post } from "@/lib/types";

type PostFormProps = {
  action: (prev: string, formData: FormData) => Promise<string>;
  post?: Post;
};

export default function PostForm({ action, post }: PostFormProps) {
  // state: 서버 응답 메시지, formAction: form 제출 연결 함수
  const [state, formAction, pending] = useActionState(action, "");
  return (
    <form action={formAction} className="post-form">
      {/* 숨겨진 태그 id 값 */}
      {/* post값이 있으면...~ */}
      {post && <input type="hidden" name="id" value={post.id} />}
      <label>
        {/* action.ts의 이름들과 똑같이 작성해야함 */}
        제목<input name="title" required defaultValue={post?.title}></input>
      </label>
      <label>
        내용
        <textarea
          name="content"
          required
          defaultValue={post?.content} // 없으면 undefined
        ></textarea>
      </label>
      {/* pending이 true(처리중이면) 버튼 비활성화 */}
      <button type="submit" disabled={pending}>
        {pending ? "저장 중..." : "저장"}
      </button>
      {/* 서버가 반환한 메시지 출력 */}
      <p>{state}</p>
    </form>
  );
}
