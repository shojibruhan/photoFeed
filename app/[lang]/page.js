import PhotoList from "../component/PhotoList";
// import { getDictionaries } from "./dictionaries";

export default async function Home() {
  // const dict = await getDictionaries(lang);
  // console.log(process.env.BASE_API_URL);
  const response = await fetch(`${process.env.BASE_API_URL}/photos/`);

  const photos = await response.json();
  console.log("data: ", photos);
  return (
    <div>
      <PhotoList photos={photos} />
    </div>
  );
}
