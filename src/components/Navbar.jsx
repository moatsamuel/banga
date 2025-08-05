//props is an object
const Navbar = (props) => {
const appName = "Chopchop";

const rowStyle = {
    paddingTop : '30px',
    paddingBottom: '30px',
    backgroundColor: 'skyblue'
}

  return (
    <div className="row" style={rowStyle}>
        <div className="col">
            <h1 className="text-center"> {appName} Header Section</h1>
            <p className="text-center"> Welcome User: {props.user} </p>
        </div>
    </div>
  )

}
export default Navbar