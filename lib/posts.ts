import { connection } from "next/server";
import { pool } from "@/lib/db";
import { Post } from "@/lib/types";

// 전체 데이터 반환
export async function getPosts(): Promise<post[]> {
  // 접속
  await connection();
  const result = await pool.query<Post>(
    "SELECT id, title, content FROM public.posts ORDER BY id DESC",
  );
  return result.rows; // Post 타입대로 return(???)
}

// 특정 id값 가진 포스트만 return(find 활용)
export async function getPost(id: number): Promise<Post> {
  const result = await pool.query<Post>(
    "SELECT id, title, content FROM public.posts WHERE id= $1", // $1 : SQL 문장 안에서 나중에 값을 넣을 자리
    [id],
  );
  // posts 배열 리스트에서 배열 하나씩 꺼내옴. 아이디 일치하는 것 찾음 => post 반환
  return result.rows[0];
}

//find()는 조건에 맞는 요소를 찾아서 그 요소 자체를 반환, 여기서는 조건에 맞는 post 객체가 반환
