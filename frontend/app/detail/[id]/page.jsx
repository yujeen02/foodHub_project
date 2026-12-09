import RestaurantDetailPage from "../../../src/features/restaurant-detail/RestaurantDetailPage";

export default async function Detail({ params }) {
  const { id } = await params;
  return <RestaurantDetailPage id={id} />;
}
