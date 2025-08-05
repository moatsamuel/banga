import Footer from "./invento_component/Footer"
import Create from "./invento_component/Create"
import Header from "./invento_component/Header"
import Products from "./invento_component/Products"


const Invento = ()=>{

    return (
        <div className="container">

            <Header/>
            <Create />
            <Products/>
            <Footer/>
            
        </div>
    )
}

export default Invento