import { createContext, useState } from "react";
const ProductContext = createContext();

const ProductProvider = ({children}) => {
    const [products, setProducts] = useState([
        {
            name: "Cutlass",
            qty: 2,
            id: 101
        },
        {
            name: "Hp Laptop",
            qty : 5,
            id: 505
        }
    ]);
    return (
        <ProductContext.Provider value={{products, setProducts}}>
            {children}
        </ProductContext.Provider>
    )
}
export {ProductContext, ProductProvider}