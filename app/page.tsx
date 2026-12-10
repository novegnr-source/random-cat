
// import { connection } from "next/server";
// import { CatImage } from "./cat-image";
// import { fetchImage } from "./fetch-image";

// export default async function Home() {
//   await connection();
//   const image = await fetchImage();
//   return <CatImage url={image.url} />;
// }

// export const dynamic = "force-dynamic";

// import { CatImage } from "./cat-image";
// import { fetchImage } from "./fetch-image";

// export default async function Home() {
//   const image = await fetchImage();
//   return <CatImage url={image.url} />;
// }



// export const dynamic = "force-dynamic";
// export const instant = false;

// import { CatImage } from "./cat-image";
// import { fetchImage } from "./fetch-image";

// export default async function Home() {
//   const image = await fetchImage();

//   return <CatImage url={image.url} />;
// }

export default function Home() {
  return <div>Hello</div>;
}