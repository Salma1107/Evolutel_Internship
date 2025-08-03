import 'bootstrap/dist/css/bootstrap.min.css';
function Header(){
    return(
        <header>
            <nav className="navbar navbar-expand-lg bg-white shadow-sm px-4 fixed-top py-3 nav-custom">
                <a href="#" className="navbar-brand d-flex align-items-center">
                    <img src="public/Evolutel.jpeg" alt="logo" height="80" className="navbar-brand me-2"/>
                </a>

                <button className='navbar-toggler' type='button' data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span className="navbar-toggler-icon"></span>
                </button>
                
                <div className="collapse navbar-collapse justify-content-end" id='navbarNav'>
                    <ul className="navbar-nav gap-3">
                        <ul className="navbar-nav gap-3 ms-auto">
                            <li className="nav-item">
                                <a href="#accueil" className="btn btn-link nav-link text-rouge-custom btn-rouge-custom">Accueil</a>
                            </li>
                            <li className="nav-item">
                                <a href="#services" className="btn btn-link nav-link text-rouge-custom btn-rouge-custom">Services</a>
                            </li>
                            <li className="nav-item">
                                <a href="#realisations" className="btn btn-link nav-link text-rouge-custom btn-rouge-custom">Réalisations</a>
                            </li>
                            <li className="nav-item">
                                <a href="#contact" className="btn btn-link nav-link text-rouge-custom btn-rouge-custom">Contact</a>
                            </li>
                        </ul>
                    </ul>
                </div>
            </nav>
        </header>
    );
};
export default Header;