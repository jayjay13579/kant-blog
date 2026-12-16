import DeletePostForm from "@/components/DeletePostForm";
import LikeButton from "@/components/LikeButton";
import { getPost } from "@/lib/posts";
import Link from "next/link";

export default async function PostPage({
  params,
  searchParams,
}: PageProps<"/posts/[id]">) {
  const { id } = await params; // URL의 id값
  console.log(await params);
  console.log(await searchParams);

  // DB에서 세부 데이터 Fetch로직 실행
  const post = await getPost(Number(id));

  // DB에서 세부 데이터 fetch(로직 있다고 치고)
  return (
    <div>
      <h1>게시글 번호 {post.id}</h1>
      <p>{post.title}</p>
      <p>{post.content}</p>
      <LikeButton />
      {/* 수정 페이지로 이동 */}
      <p>
        <Link href={`/posts/${post.id}/edit`}>수정</Link>
      </p>
      {/* 삭제 컴포넌트 추가 */}
      <DeletePostForm id={post.id} />
    </div>
  );
}
