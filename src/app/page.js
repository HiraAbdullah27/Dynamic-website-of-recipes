import React from "react";
import Link from "next/link";

async function HomePage() {

  const res = await fetch("https://dummyjson.com/recipes")
  const response = await res.json();
  // console.log(response.recipes)
  return (
    <div className="grid grid-cols-3 gap-5">

    {response.recipes.map((recipe) => {
      return (
        <Link className="bg-gray-200 rounded-md flex flex-col items-center justify-center" href={`/recipe/${recipe.id}`} key={recipe.id}>
          <img className="h-[150px] w-[150px] rounded-full " src={recipe.image}></img>
          <h2>{recipe.name} </h2>
        </Link>
      )
    })}
    
    </div>
  );
}
<></>
export default HomePage;
