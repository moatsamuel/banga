import {useContext, useState} from "react"
import { ProductContext } from "../context/ProductContext"

const Create = () => {
    const {products, setProducts} = useContext(ProductContext)
    //handle inputs: one state
    const [data, setData] = useState({
        name: "",
        qty: "",
        id: Date.now()
    }) 
    //handle the form submission: validate|update the state
    function handleProduct(e){
        e.preventDefault();

        //validate
        if(data.name=="" || data.qty==""){
            alert("All fields are required")
            return false
        }
        setData({...data, id: Date.now()});
        //update the state
        setProducts([data, ...products]);

    }
  return (
    <div className="row text-center formy">
        <div className="col-md-6 offset-md-3">
            <h3>Add Product</h3>
        </div>
        <div className="col-md-8 offset-md-2">
            <form className="py-3 px-5 brr" onSubmit={handleProduct}>
            <div className="row my-4">
                <div className="col-md-7">
                <input
                    type="text"
                    className="form-control"
                    placeholder="product name"
                    value={data.name}
                    onChange={function(e){
                        setData({...data, name: e.target.value});
                    }}
                />
                </div>
                <div className="col-md-3">
                <input type="number" className="form-control" placeholder=" Qty" value={data.qty} 
                    onChange={function(e){
                        setData({...data, qty: e.target.value})
                    }}
                
                />
                </div>
                <div className="col-md-2 text-end">
                <input
                    type="submit"
                    defaultValue="Add Product"
                    className="btn btn-primary mine"
                />
                </div>
            </div>
            </form>
        </div>
    </div>

  )
}

export default Create