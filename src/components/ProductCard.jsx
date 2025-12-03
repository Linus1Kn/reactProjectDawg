import React from "react";
import starFilled from '/public/star-filled.svg';
import starLined from '/public/star-lined.svg';

export default function ProductCard({products, page, setPage, favourites, setFavourites}) {

	function clickFavourite(product){
		if (favourites.includes(product)){
			setFavourites(favourites => favourites.filter(item => item !== product));
		}else{
			setFavourites(favourites => [...favourites, product])
		}
	}

	return !products ? (

		<div className="flex justify-center">
			<h3 className="font-bold text-5xl">Loading...</h3>
		</div>
		
	) : (
		<div className="flex flex-wrap m-auto w-10/12">
			{products.slice((page-1)*10, page*10).map(product => (
				<div key={product} className="relative w-1/5 aspect-square overflow-hidden bg-gray-500 rounded-b-sm">
					<img className="absolute w-full h-full object-cover blur-md" src={product} alt="dog-background"/>
					<img className="absolute w-full h-full object-contain" src={product} alt="dog"/>

					<button onClick={function(){clickFavourite(product)}} className="absolute"><img src={favourites.includes(product) ? starFilled : starLined} alt="star icon" className="h-8" /></button>
				</div>
			))}
		</div>
	)
}