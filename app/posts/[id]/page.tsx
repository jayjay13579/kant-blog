// /posts/2 => params id =2, 뒤의 숫자들이 아래 params로 전달됨

import LikeButton from "@/components/LikeButton";

export default async function PostPage({
  params,
  searchParams,
}: PageProps<"/posts/[id]">) {
  const { id } = await params; // URL의 id값
  console.log(await params);
  console.log(await searchParams);
  // DB에서 세부 데이터 fetch(로직 있다고 치고)
  return (
    <div>
      <h1>게시글 번호 {id}</h1>
      <LikeButton />
    </div>
  );
}
