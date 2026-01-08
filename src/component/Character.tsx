import CardCharacter from "./CardCharacter";
import { useQuery } from "@tanstack/react-query";
import Container from "./Container";

type CharacterType = {
  id: number;
  name: string;
  status: "Alive" | "Dead" | "unknown";
  image: string;
  species: string;
  gender: string;
};

const Characters = () => {
  // react query
  const { data, isLoading, isError } = useQuery<{
    results: CharacterType[];
  }>({
    queryKey: ["characters"],
    queryFn: async () => {
      const res = await fetch("https://rickandmortyapi.com/api/character");
      return res.json();
    },
  });

  if (isLoading) {
    return <p style={{ color: "#fff" }}>Loading characters...</p>;
  }

  if (isError) {
    return <p style={{ color: "red" }}>Something went wrong</p>;
  }

  return (
    <>
  <Container>
  <section className="pt-20 m-auto">
    <div className="px-5 mt-9 mb-5">
      <h2 className="text-5xl font-bold text-left">
        Characters
      </h2>

      <p className="text-gray-400 mt-2 max-w-xl">
        Discover the most popular and fan-favorite characters from the series,
        all in one place.
      </p>
    </div>

    <div className="grid grid-cols-4 gap-6 mt-10 p-5">
      {data?.results.slice(0, 8).map((char) => (
        <CardCharacter key={char.id} {...char} />
      ))}
    </div>
  </section>
</Container>

    </>
  );
};

export default Characters;
