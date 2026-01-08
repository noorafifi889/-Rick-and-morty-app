import { useQuery } from '@tanstack/react-query'

type Character = {
  id: number
  name: string
  status: string
  image: string
}

const Test = () => {
  // const getMutation  = useMutation ({
  //   mutationFn:()=> fetch ("https://jsonplaceholder.typicode.com/todos").then((res) => res.json()) ,
  //   onSuccess: alert("success")

  // })
   const   {data  }= useQuery< {results: Character[] }>({
    queryKey : ['characters'],
    queryFn: ()=> fetch ("https://rickandmortyapi.com/api/character").then((res) => res.json())
   }
   )
console.log(data)
return (
  <div>
    {/* <button onclick ={()=> getMutation.mutate()}>get Todos  </button> */}
    {data?.results.map((char) => (
      <div key={char.id}>
        {char.name}
      </div>
    ))}
  </div>
)

}
export default Test