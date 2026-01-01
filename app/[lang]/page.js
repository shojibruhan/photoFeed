import { getDictionaries } from "./dictionaries";

export default async function Home({ params: { lang } }) {
  const dict = await getDictionaries(lang);
  return (
    <div>
      <h1>Photo Feed</h1>
      <h3>{dict.followers}</h3>
    </div>
  );
}
