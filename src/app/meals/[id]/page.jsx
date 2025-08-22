import Image from "next/image";
import React from "react";

const getSingleMeals = async (id) => {
  const res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`,
    {
      cache: "force-cache",
    }
  );
  const { meals } = await res.json();
  return meals;
};

export async function generateMetadata({ params }) {
  const { id } = await params;
  const [post] = await getSingleMeals(id);
  return {
    title: post?.strMeal,
    description: post?.strInstructions,
  };
}

export default async function MealsDetails({ params }) {
  const { id } = await params;
  const meals = await getSingleMeals(id);

  return (
    <div>
      <h1>Meals details</h1>
      <div>
        {meals?.map((meal) => {
          return (
            <div key={meal?.idMeal}>
              <Image
                className="mx-auto object-center object-contain"
                src={meal?.strMealThumb}
                alt={meal?.strMeal}
                width={300}
                height={300}
                placeholder="blur"
                blurDataURL="..."
              />

              <div>
                <h1 className="text-2xl font-bold">{meal?.strMeal}</h1>
                <p>{meal.strInstructions}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
