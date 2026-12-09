import FoodList from "../components/FoodList";

export default async function Home({ searchParams }) {
  const params = await searchParams;
  const name = typeof params.name === "string" ? params.name : "";
  return <FoodList name={name} />;
}
