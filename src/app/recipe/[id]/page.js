import React from 'react'
import Link  from 'next/link';

async function Detailpage({params}) {
  const {id} = await params ; 
  const res = await fetch (`https://dummyjson.com/recipes/${id}`);
  const recipe = await res.json();

  return (
    <div className='h-screen gap-1 px-[5%] flex flex-col'>
        <img className='h-[50%] w-[100%]' src={recipe.image} alt=''></img>
        <div className='flex py-2 '>
            <h2 className='font-bold '>{recipe.name}</h2>
            <Link href='/' className='rounded-3xl bg-green-500 w-[10%] h-[55%] ml-[80%] flex items-center justify-center'><button>Go Back</button></Link>
        </div>
        
    


        <h2 className='font-bold'>Instruction</h2>
        <ul className='list-disc pl-5 '>{recipe.instructions.map((Instruction,index)=> {
            return (
                 <li key={index}>{Instruction}</li>
            )
        })}  </ul>
        <h2 className='font-bold'>Ingredients</h2>
        <ul className='list-disc pl-5'>{recipe.ingredients.map((ingredients,index) => {
            return(
                <li key={index}>{ingredients}</li>
            )
        })}</ul>
    </div>
  );

}

export default Detailpage 

