import 'bootstrap/dist/css/bootstrap.min.css';
import { FaFacebook, FaLinkedin, FaInstagram } from 'react-icons/fa';


function Footer(){
    return(
        <footer className="p-5" style={{backgroundColor: "#1C2E84", color: "white"}}>
            <div className="container">
                <div className="row mb-3">
                    <div className="col-md-4 mb-3 mb-md-0">
                        <h5>Suivez-nous</h5>
                        <div className="d-flex gap-3">
                            <a href="#" rel="noopener noreferrer" className="text-white fs-4"><FaFacebook/></a>
                            <a href="#" rel="noopener noreferrer" className="text-white fs-4"><FaLinkedin/></a>
                            <a href="#" rel="noopener noreferrer" className="text-white fs-4"><FaInstagram/></a>
                        </div>
                    </div>

                    <div className="col-md-4 mb-3 mb-md-0">
                        <h5>Informations</h5>
                        <ul className="list-unstyled">
                            <li><a href="#" className="text-white text-decoration-none">Mentions légales</a></li>
                            <li><a href="#" className="text-white text-decoration-none">Politique de confidentialité</a></li>
                            <li><a href="#" className="text-white text-decoration-none">Conditions d'utilisation</a></li>
                        </ul>
                    </div>

                    <div className="col-md-4">
                        <h5>Contact</h5>
                        <p>33, Hay Najah, Bloc E, Magasin N° 1, Casablanca</p>
                        <p>Téléphone : 05227-80849</p>
                    </div>
                </div>

                <div className="text-center border-top pt-3">
                    <small>© 2025 EVOLUTEL</small>
                </div>
            </div>
        </footer>
    );
};
export default Footer;