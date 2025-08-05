
import { useContext } from "react"
import { ProductContext } from "../context/ProductContext"

const Products = () => {
    const {products, setProducts} = useContext(ProductContext);
    let sn = 1
    
    //a method that takes an id and delete the product with such id from the state: filter

    function deleteProduct(id){
        //send a request to an endpoint
        //React will remove product from ui: we need to update the state
        const updatedProduct = products.filter(function(prod){
            return prod.id != id;
        });
        setProducts(updatedProduct)
    }

  return (
    <div className="row products text-center">
        <div className="col-md-6 offset-md-3">
            <h3>Products Inventory </h3>
        </div>
        <div className="col-md-8 offset-md-2">
            <table className="table">
            <thead>
                <tr>
                <th>S/N</th>
                <th>Product Name</th>
                <th>Quantity</th>
                <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {
                    products && products.length > 0 ?
                    (
                        products.map(function(pro){
                            return (
                                <tr key={pro.id}>
                                    <td> {sn++} </td>
                                    <td>{pro.name}</td>
                                    <td> {pro.qty}</td>
                                    <td>
                                        <button className="btn btn-danger btn-sm" onClick={
                                            function (){
                                                deleteProduct(pro.id)
                                            }
                                        }>Delete</button>
                                    </td>
                                </tr>
                            )
                        })
                    ):
                    (
                       <p className="alert alert-warning">
                        No products found in inventory. Start Creating
                       </p> 
                    )
                    


                }

                

            </tbody>
            </table>
        </div>
    </div>

  )
}

export default Products