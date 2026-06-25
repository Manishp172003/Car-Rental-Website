import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

const Home = () => {
  return (
    <>
      <Navbar />

      <div style={{ minHeight: "70vh", padding: "40px" }}>
        <h1>Home</h1>
        <p>Welcome to the car rental service.</p>
      </div>

      <Footer />
    </>
  );
};

export default Home;