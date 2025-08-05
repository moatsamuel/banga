
const Footer = ({user}) => {
  
return (
    <div className="row py-5">
        <div className="col py-5">
            <h1 className="text-center">
                Footer Section 
            </h1>
            <p className="text-center">
                Goodbye {user}
            </p>
        </div>
    </div>
  )
}
export default Footer