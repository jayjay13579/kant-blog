"use server";

// useActioState에 연결하는 서버 전용 함수
// _prev : 이전의 결과 메시지(_:반환된 데이터가 없다고 하는 것을 표시하는 관례)
// formData: 넘어온 폼 데이터

export async function createPost(
  _prev: string,
  formData: FormData,
): Promise<string> {
  // console.log("폼 데이터:", formData);
  // { title: 'ㅇㄹ', content: 'ㄴㅇㄹ' }
  //테스트용 2초지연
  await new Promise<void>((resolve) => setTimeout(resolve, 2000));
  // 클라이언트로부터 전송받은 데이터
  const title = String(formData.get("title")).trim();
  // content 값 비어있으면 "" 출력
  const content = String(formData.get("content") || "").trim();
  // 제목, 내용 확인
  if (!title || !content) {
    return "제목과 내용을 입력하세요";
  }
  console.log(title, content);
  return "서버전송 완료";
}
