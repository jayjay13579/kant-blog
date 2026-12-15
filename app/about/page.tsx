import Image from "next/image";

export default function AboutPage() {
  return (
    <>
      <p>블로그 소개</p>
      {/* // public/images/profile.png => 실제 주소 접근은 /images/profile.png
      // 실제 배포시 public폴더는 경로에서 생략
       */}
      {/* eager:바로 로딩, lazy:스크롤 다운했을 때 이미지 근처를 렌더링할 때 로딩 */}
      <Image
        src="/images/profile.png"
        alt="개발자 프로필 사진"
        width={200}
        height={160}
        loading="eager"
      ></Image>
    </>
  );
}
