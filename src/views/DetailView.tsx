import { useParams } from "react-router-dom";

export const DetailView = () => {
  const { id } = useParams()
  return (
    <div>
      <h1 className="text-2xl">Detail View with id: { id } </h1>
    </div>
  )
}
