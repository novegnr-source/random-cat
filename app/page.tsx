
// import { connection } from "next/server";
// import { CatImage } from "./cat-image";
// import { fetchImage } from "./fetch-image";

// export default async function Home() {
//   await connection();
//   const image = await fetchImage();
//   return <CatImage url={image.url} />;
// }

import { Suspense } from "react";
import { CatImage } from "./cat-image";
import { fetchImage } from "./fetch-image";

async function Cat() {
  const image = await fetchImage();

  return <CatImage url={image.url} />;
}

export default function Home() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Cat />
    </Suspense>
  );
}