"use client";

import Link from "next/link";

export default function ErrorPage() {
  return (
    // fragment 태그 (=빈 태그)-> dom 태그로 구성되지 않음
    // 여러 요소를 하나로 묶어서 반환하되
    // 실제 화면의 HTML에는 묶는 태그를 추가하지 않기 위해 사용
    // 다만 묶은 영역에 className을 붙여서 스타일을 적용하거나,
    // 클릭 이벤트를 처리해야 한다면 실제 요소인 <div> 같은 태그가 필요
    <>
      <h1>오류가 발생했습니다.</h1>
      <Link href="/">홈으로 돌아가기</Link>
    </>
  );
}
