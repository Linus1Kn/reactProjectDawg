import { getDogs } from './lib/store'
import { getList } from './lib/list'
import { useState, useEffect } from 'react'
import ProductCard from './components/productcard'
import Dropdown from './components/Sort'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

function App() {

  const [site, setSite] = useState(0)
  
  const [page, setPage] = useState(1)
  const [breed, setBreed] = useState("hound")

  const [favourites, setFavourites] = useState([])

  const [products, setProducts] = useState(null)
  async function fetchProducts() {
    setProducts(null)
    const product = await getDogs(breed)
    setProducts(product.message)
  }

  const [list, setList] = useState({})
  async function fetchList() {
    const l = await getList()
    setList(l.message)
  }

  useEffect(()=>{
    fetchProducts()
  }, [breed])
  useEffect(()=>{
    fetchList()
  }, [])

  const sites = [
    function(){
      return (
        <>
          <Dropdown list={list} products={products} breed={breed || "Unknown"} setBreed={setBreed} page={page} setPage={setPage}/>
          <ProductCard products={products} page={page} setPage={setPage} favourites={favourites} setFavourites={setFavourites} />
        </>
      )
    },
    function(){
      return (
        <>
          <Dropdown list={list} products={favourites} breed={breed || "Unknown"} setBreed={setBreed} page={page} setPage={setPage}/>
          <ProductCard products={favourites} page={page} setPage={setPage} favourites={favourites} setFavourites={setFavourites} />
        </>
      )
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar setPage={setPage} setSite={setSite} />
      {sites[site]()}
      <Footer/>
    </div>
  )
}

export default App
