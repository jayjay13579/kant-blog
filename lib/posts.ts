// 게시글 형태 객체 타입 선언

// db로 전환 시엔 같은 형태로 데이터 스키마 만듦
export type Post = {
  id: number;
  title: string;
  content: string;
};

// TODO: DB로 전환
// 샘플 데이터

const posts: Post[] = [
  {
    id: 1,
    title: "React 기초 강의 - 10강",
    content: "React.js Typescript로 학습시작",
  },
  {
    id: 2,
    title: "Next.js 초보 강의",
    content: "Next.js 학습시작, 프론트 엔드 + 백엔드 프레임워크",
  },
  {
    id: 3,
    title: "자바스크립트 초보 강의",
    content: "Next.js 학습시작, 프론트 엔드 + 백엔드 프레임워크",
  },
];

// 전체 데이터 반환
export async function getPosts() {
  return posts;
}

// 특정 id값 가진 포스트만 return(find 활용)
export async function getPost(id: number) {
  // posts 배열 리스트에서 배열 하나씩 꺼내옴. 아이디 일치하는 것 찾음 => post 반환
  return posts.find((post) => post.id === id);
  //find()는 조건에 맞는 요소를 찾아서 그 요소 자체를 반환, 여기서는 조건에 맞는 post 객체가 반환
}
