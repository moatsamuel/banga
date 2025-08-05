
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Welcome from "./components/Welcome";
import Footer from "./components/Footer";
import Table from "./components/Table"
import Form from "./Form"
function App(){
  const username = "gentlesammy";

  return (
    <div className="container">
      <Navbar user = {username}  />
      <Form />
      <Hero />
      <Welcome />
      <Table/>
      <Footer user = {username} />
    </div>
  )
}
export default App;

