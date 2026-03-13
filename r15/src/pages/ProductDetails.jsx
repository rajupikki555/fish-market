import { useParams } from "react-router-dom";

export default function ProductDetails(){

  const { id } = useParams();

  return(

    <div>

      <h2>Fish Details Page</h2>
      <p>Product ID: {id}</p>

    </div>

  );

}