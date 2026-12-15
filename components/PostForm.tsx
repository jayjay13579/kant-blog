"use client";

import { useActionState } from "react";

type PostFormProps = {
  action: (prev: string, formData: FormData) => Promise<string>;
};

export default function PostForm({ action }: PostFormProps) {
  // state: 서버 응답 메시지, formAction:form 제출 함수
  const [state, formAction, pending] = useActionState(action, "");
  return (
    <form action={formAction} className="post-form">
      <label>
        {/* action.ts의 이름들과 똑같이 작성해야함 */}
        제목<input name="title" required></input>
      </label>
      <label>
        내용<textarea name="content" required></textarea>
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

// submit 버튼 클릭시 formAction 함수 호출
// (action.ts의 creatPost 함수를 formAction함수로 줄 예정)
// 함수가 반환한 state값이
