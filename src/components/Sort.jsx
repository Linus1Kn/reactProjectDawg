import React, { useState } from "react";
import search from '/public/search.png';
import arrowRight from '/public/arrow-right.png';
import arrowLeft from '/public/arrow-left.png';

function PageButtons({page, setPage, products}){
	
	function scrollPage(increment){
		const newPage = page+increment
		if (newPage <= 0 || products.length < (newPage-1)*10+1){return}
		setPage(newPage)
	}
	
	function nextPage(){
		scrollPage(1)
	}
	function prevPage(){
		const newPage = 
		scrollPage(-1)
	}

	return (
		<div className="flex gap-2">
			<button 
				className="rounded-lg bg-blue-500 hover:bg-blue-400 text-white font-semibold p-1 flex justify-center items-center" 
				onClick={prevPage}
			>
				<img className="h-4" src={arrowLeft} alt="Arrow Icon" />
			</button>
			<p className="font-bold text-blue-500">{page} / {Math.ceil((products.length)/10)}</p>
			<button 
				className="rounded-lg bg-blue-500 hover:bg-blue-400 text-white font-semibold p-1 flex justify-center items-center" 
				onClick={nextPage}
			>
				<img className="h-4" src={arrowRight} alt="Arrow Icon" />
			</button>
		</div>
	)
}

export default function Dropdown({list, products, breed, setBreed, page, setPage}) {
	const [selected, setSelected] = useState("");

	function onSearch(){
		console.log(selected)
		setBreed(selected)
		setPage(1)
	}

	return (
		<div className="m-6 flex flex-col gap-7">

			<div className="flex justify-center gap-3">
				<select 
					className="bg-gray-100 rounded-lg"
					value={selected}
					onChange={(e) => setSelected(e.target.value)}
				>
					{Object.keys(list).map(product => (
						<option key={product} value={product}>
							{product}
						</option>
					))}
				</select>
				<button 
					className="rounded-lg bg-blue-500 hover:bg-blue-400 text-white font-semibold p-1 px-3 flex justify-center items-center" 
					onClick={onSearch}
				>
					<img className="h-4 mr-2" src={search} alt="Search Icon" /> Search
				</button>
			</div>

			<div className="flex flex-col gap-2">
				<div className="flex justify-center text-black font-semibold"><p>you're looking at some {breed}s</p></div>
				<div className="flex justify-center">
					<PageButtons page={page} setPage={setPage} products={products || []} />
				</div>
			</div>

		</div>
	)
}