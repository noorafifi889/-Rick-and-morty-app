import { useState } from "react"
import CardCharacter from "../component/CardCharacter"
import { useQuery } from "@tanstack/react-query"
import { Link } from "react-router-dom"
import HeroSection from "../component/HeroSection"

const Characters = () => {
  const [search, setSearch] = useState("")

  const { data, isLoading, isError } = useQuery({
    queryKey: ["characters"],
    queryFn: async () => {
      const res = await fetch("https://rickandmortyapi.com/api/character")
      return res.json()
    },
  })

  if (isLoading) return <p style={{ color: "#fff" }}>Loading characters...</p>
  if (isError) return <p style={{ color: "red" }}>Something went wrong</p>

  const filteredCharacters = data?.results.filter((char) =>
    char.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
<>
        <HeroSection />
    <div className="max-w-5xl m-auto px-6 " style={{"margin":"auto"}}  >
      {/* Title */}
      <div className="mt-10 mb-6 text-center">
        <h2 className="text-5xl font-extrabold tracking-tight pt-5">Characters</h2>
        <p className="text-gray-400 mt-5 max-w-xl mx-auto inline-block pt-5">
          Discover the most popular and fan-favorite characters from the series.
        </p>
      </div>

      {/* Search */}
      <div className="flex justify-center mb-8">
        <input
          type="text"
          placeholder="Search characters..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md rounded-xl bg-white/10 border border-white/10 px-5 py-3 text-white outline-none focus:border-amber-500"
        />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mx-[60px]">
        {filteredCharacters?.map((char) => (
          <Link key={char.id} to={`/character/${char.id}`}>
            <CardCharacter {...char} />
          </Link>
        ))}
      </div>
    </div>
</>
  )
}

export default Characters
