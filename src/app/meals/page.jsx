import Image from "next/image";
import MealsSearchInput from "./components/MealsSearchInput";
import Link from "next/link";

export const metadata = {
  title: "All Meals",
  description: "Generated All meals api call",
};

export default async function Meals({ searchParams }) {
  const search = await searchParams;

  const fetchMeals = async () => {
    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${search?.search}`
      );
      const data = res?.json();
      return await data;
    } catch (error) {
      console.log(error);
      return [];
    }
  };

  const mealsData = await fetchMeals();
  const meals = mealsData?.meals;

  return (
    <div>
      <h1>All Meals</h1>

      <MealsSearchInput />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        {meals?.map((meal) => {
          return (
            <div key={meal?.idMeal}>
              <Image
                placeholder="blur"
                blurDataURL="..."
                src={meal?.strMealThumb}
                alt={meal?.strMeal}
                width={300}
                height={300}
              />

              <h1 className="text-2xl font-bold">{meal?.strMeal}</h1>
              <p className="mb-2">{meal?.strInstructions.slice(0, 200)}...</p>

              <Link
                className="bg-green-700 px-3 py-2"
                href={`/meals/${meal?.idMeal}`}
              >
                Details
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
