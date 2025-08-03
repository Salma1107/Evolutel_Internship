import 'bootstrap/dist/css/bootstrap.min.css';
function Accueil(){
    return(
       <section className="py-5" style={{ backgroundColor: "#B72824", color: "white"}} id="accueil">
        <h1 className="fw-bold">Binvenue chez Evolutel</h1>
        <p className="lead fw-bold">
            Solutions professionnelles en sécurité électronique, détection incendie, gestion des parkings, et plus encore.
        </p>
        <img src="camera.jpg" alt="Caméra de surveillance" className="img-fluid rounded mt-4" style={{maxWidth: "600px"}}/>
       </section>
    );
};
export default Accueil;