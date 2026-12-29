import React, {useState, useEffect} from "react"
import ProductSkeleton from "./components/ProductSkeleton.jsx"


import ProductCard from './components/ProductCard.jsx'

function App() {
  const[product, setProducts]=useState([])
  const[search, setSearch]= useState("")
  const[loading, setLoading]=useState(false)
  const[error, setError]=useState("")



  async function getData() {
    try {
      setLoading(true)
      const res = await fetch("https://dummyjson.com/products")

    const products = await res.json()
    setProducts(products.products)
    } catch (error) {
      setError(error.message)
      console.log(error)
    
    } finally{
      setLoading(false)
    
  }
}

  useEffect(()=>{
    getData()
  }, [])


  const filterProducts = product.filter((item)=> item.title.toLowerCase().includes(search.toLowerCase()))


  return (
    <main className="min-h-screen bg-canvas text-ink">
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
          <a href="#" className="flex items-center gap-2.5" aria-label="Forme home">
            <span className="grid size-9 place-items-center rounded-full bg-ink text-lime">
              <svg aria-hidden="true" viewBox="0 0 32 32" className="size-5" fill="none">
                <path d="M7 23.5 16 7l9 16.5H7Z" stroke="currentColor" strokeWidth="1.6" />
                <path d="M12 23.5 16 16l4 7.5" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </span>
            <span className="text-[17px] font-semibold tracking-[0.16em]">FORME</span>
          </a>

          <nav className="hidden items-center gap-8 text-xs font-medium text-quiet md:flex">
            <a href="#collection" className="transition-colors hover:text-ink">Collection</a>
            <a href="#about" className="transition-colors hover:text-ink">Our point of view</a>
          </nav>

          <a
            href="#collection"
            className="rounded-full border border-line px-4 py-2 text-xs font-medium transition-colors hover:border-ink hover:bg-ink hover:text-white"
          >
            Explore the edit <span className="ml-1.5" aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <section className="mx-auto max-w-[1440px] px-5 pb-12 pt-12 sm:px-8 sm:pb-16 sm:pt-16 lg:px-12 lg:pt-20">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-quiet">
              <span className="size-1.5 rounded-full bg-olive" />
              Objects for everyday living
            </p>
            <h1 className="mt-5 max-w-3xl text-[2.65rem] font-medium leading-[1.08] tracking-[-0.055em] text-ink sm:text-6xl lg:text-[4.5rem]">
              Good things,
              <br className="hidden sm:block" /> chosen with <span className="font-serif italic text-olive">intention.</span>
            </h1>
          </div>
          <p id="about" className="max-w-xs text-sm leading-6 text-quiet md:mb-1">
            A thoughtful collection of pieces that make the everyday feel a little more considered.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-5 text-[10px] font-medium uppercase tracking-[0.16em] text-quiet">
          <span>Thoughtfully selected</span>
          <span className="hidden size-1 rounded-full bg-[#c9cbc2] sm:block" />
          <span>Made to be lived with</span>
          <span className="hidden size-1 rounded-full bg-[#c9cbc2] sm:block" />
          <span>Always in good taste</span>
        </div>
      </section>

      <section id="collection" className="mx-auto max-w-[1440px] px-5 pb-20 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 border-y border-line py-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 flex-1 items-center gap-4">
            <label className="relative block w-full max-w-sm">
              <span className="sr-only">Search products</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                className="absolute left-0 top-1/2 size-4 -translate-y-1/2 text-quiet"
              >
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 4.5 4.5" />
              </svg>
              <input
              onChange={(e)=> setSearch(e.target.value)}
                type="search"
                placeholder="Search the collection"
                className="w-full border-0 bg-transparent py-2 pl-7 pr-3 text-sm text-ink outline-none placeholder:text-[#a3a69c]"
              />
            </label>
          </div>

          <div className="flex items-center justify-between gap-4 lg:justify-end">
            <p className="text-xs text-quiet">A few favorites</p>
            <label className="flex items-center gap-2 text-xs text-quiet">
              <span className="hidden sm:inline">Sort by</span>
              <select defaultValue="featured" className="rounded-full border border-line bg-transparent px-3 py-2 text-xs text-ink outline-none focus:border-olive">
                <option value="featured">Featured</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
                <option value="rating">Top rated</option>
              </select>
            </label>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto py-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <button type="button" className="shrink-0 rounded-full border border-ink bg-ink px-4 py-2 text-xs font-medium text-white">
            All objects
          </button>
          <button type="button" className="shrink-0 rounded-full border border-line bg-transparent px-4 py-2 text-xs font-medium text-quiet hover:border-ink hover:text-ink">
            Beauty
          </button>
          <button type="button" className="shrink-0 rounded-full border border-line bg-transparent px-4 py-2 text-xs font-medium text-quiet hover:border-ink hover:text-ink">
            Furniture
          </button>
          <button type="button" className="shrink-0 rounded-full border border-line bg-transparent px-4 py-2 text-xs font-medium text-quiet hover:border-ink hover:text-ink">
            Fragrance
          </button>
          <button type="button" className="shrink-0 rounded-full border border-line bg-transparent px-4 py-2 text-xs font-medium text-quiet hover:border-ink hover:text-ink">
            Tech
          </button>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-8 pt-3 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4 lg:gap-y-10">
{loading ? (
  Array.from({ length: 4 }).map((_, index) => (
    <ProductSkeleton key={index} />
  ))
) : error ? (
  <div className="col-span-full py-10 text-center">
    <h2 className="text-xl font-semibold text-red-600">
      Something went wrong!
    </h2>
    <p className="mt-2 text-gray-500">{error}</p>
  </div>
) : (
  filterProducts.map((item) => (
    <ProductCard
      key={item.id}
      image={item.thumbnail}
      title={item.title}
      price={item.price}
      rating={item.rating}
      badge="Everyday favorite"
    />
  ))
)}
  

</div>
      </section>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-5 py-6 text-[10px] uppercase tracking-[0.15em] text-quiet sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <span>FORME — The considered collection</span>
          <span>Less, but better.</span>
        </div>
      </footer>
    </main>
  )
}

export default App
