
import Dasgboard from "../pages/Dashboard";
import Info from "../components/Info";
import Footer from "../pages/Footer";


export default function View(){
    return(
        <>
        <div className="maximo">
            <div className="navbar">
                <Dasgboard/>
                <Info/>
            </div>
            <Footer/>
        </div>
        </>
    )
}