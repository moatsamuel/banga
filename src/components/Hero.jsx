

const Hero = () => {
    

  
return (
    <div className="row" style={ {padding:'100px 20px', backgroundColor:'tomato', textAlign: 'center'} }>
        <div className="col">
            <h1 className="text-center">
                Hero Section 
            </h1>
            <button className="btn btn-primary" onClick={
                function(){
                    alert("You clicked me")
                }
            }  >Read More</button>
        </div>
    </div>
  )
}
export default Hero