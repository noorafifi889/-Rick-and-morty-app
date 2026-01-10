import { useQuery } from "@tanstack/react-query"
import { useParams, Link } from "react-router-dom"

const SingleCard = () => {
  const { id } = useParams()

  const { data, isLoading, isError } = useQuery({
    queryKey: ["character", id],
    queryFn: async () => {
      const res = await fetch(
        `https://rickandmortyapi.com/api/character/${id}`
      )
      if (!res.ok) throw new Error("Error fetching character")
      return res.json()
    },
  })

  if (isLoading)
    return <p className="text-center text-white mt-20">Loading...</p>

  if (isError)
    return <p className="text-center text-red-500 mt-20">Error loading character</p>

  const statusColor =
    data.status === "Alive"
      ? "bg-green-500"
      : data.status === "Dead"
      ? "bg-red-500"
      : "bg-gray-500"

  return (
 <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-slate-900 to-black px-6 py-16">
  <div className="max-w-4xl w-full rounded-3xl bg-white/10 backdrop-blur-xl border border-white/10 shadow-2xl p-10 flex flex-col md:flex-row gap-8 text-white"  style={{"padding":"50px"}}>

        {/* Image */}
        <div className="flex-shrink-0 mx-auto">
          <img
            src={data.image}
            alt={data.name}
            className="w-64 h-64 rounded-2xl object-cover shadow-xl"
          />
        </div>

        {/* Content */}
        <div className="flex-1 space-y-5">

          {/* Name + Status */}
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight">
              {data.name}
            </h1>
            <span
              className={`inline-block mt-2 px-4 py-1 text-sm font-semibold rounded-full ${statusColor}`}
            >
              {data.status}
            </span>
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-gray-400">Species</p>
              <p className="font-semibold">{data.species}</p>
            </div>

            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-gray-400">Gender</p>
              <p className="font-semibold">{data.gender}</p>
            </div>

            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-gray-400">Origin</p>
              <p className="font-semibold">{data.origin?.name}</p>
            </div>

            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-gray-400">Location</p>
              <p className="font-semibold">{data.location?.name}</p>
            </div>
          </div>

          {/* Episodes */}
          <div className="bg-white/5 rounded-xl p-4">
            <p className="text-gray-400 mb-2">Episodes</p>
            <p className="font-semibold">
              Appeared in {data.episode.length} episodes
            </p>
          </div>

          {/* Actions */}
          <Link
            to="/"
            className="inline-block mt-5 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 transition font-semibold text-black"
          >
            ← Back to Characters
          </Link>
        </div>
      </div>
    </div>
  )
}

export default SingleCard
