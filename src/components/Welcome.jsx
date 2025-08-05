
import "./all.css";
import VisitCount from "./VisitCount"

import xyz from "../assets/s3.jpg"; //import an image

const Welcome = () => {
  
return (
    <div className="row yela">
        <div className="col-md-12">
            <h1 className="text-center">
                Welcome Section 
            </h1>
        </div>
        <div className="col-md-4">
            <img src={xyz} alt="Just a meal" className="img-fluid" />
        </div>
        <div className="col-md-8">
            <h3 className="text-center">
                This is Chopchop
            </h3>
            <p className="text-center">
                At Chopchop, we provide food that nourishes your soul
                and makes you happy and healthy always. 
                At Chopchop, we provide food that nourishes your soul
                and makes you happy and healthy always. 
                At Chopchop, we provide food that nourishes your soul
                and makes you happy and healthy always. 
            </p>
        </div>
        <VisitCount />
    </div>
  )
}
export default Welcome