import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'aos/dist/aos.css';
import { useEffect } from 'react';
import Aos from 'aos';

function Realisations() {
  useEffect(() => {
    Aos.init({ duration: 1000,
      once: false
     });
  }, []);

  return (
    <section className="py-5 bg-dark text-white" id="realisations">
      <div className="container">
        <h2 className="text-center mb-5" data-aos="fade-up">Nos Réalisations</h2>

        <div id="carouselRealisation" className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-inner">

            <div className="carousel-item active">
              <div className="row align-items-center">
                <div className="col-md-6" data-aos="fade-right">
                  <img src="CameraSupermarche.jpg" alt="Supermarché" className="img-fluid rounded" />
                </div>
                <div className="col-md-6" data-aos="fade-left">
                  <h4 className="fw-bold">Installation des caméras de surveillance</h4>
                  <p>
                    Installation complète d’un système de vidéosurveillance haute définition pour les grands supermarchés,
                    afin de sécuriser les zones sensibles, optimiser la prévention des vols et renforcer la tranquillité
                    du personnel et des clients.
                  </p>
                </div>
              </div>
            </div>

            <div className="carousel-item">
              <div className="row align-items-center">
                <div className="col-md-6 order-md-2" data-aos="fade-left">
                  <img src="DetectionIncendie.jpg" alt="Detection Incendie" className="img-fluid rounded" />
                </div>
                <div className="col-md-6 order-md-1" data-aos="fade-right">
                  <h4 className="fw-bold">Installation de systèmes de détection incendie</h4>
                  <p>
                    Mise en place d’un système de détection incendie adressable dans les blocs opératoires et les services critiques.
                  </p>
                </div>
              </div>
            </div>

            <div className="carousel-item">
              <div className="row align-items-center">
                <div className="col-md-6" data-aos="fade-right">
                  <img src="ControleAcces.jpg" alt="Contole d'acces" className="img-fluid rounded" />
                </div>
                <div className="col-md-6" data-aos="fade-left">
                  <h4 className="fw-bold">Installation d’un système de contrôle d’accès multi-zones</h4>
                  <p>
                    Mise en place d’un système de contrôle d’accès par badge et empreinte digitale pour sécuriser les différents étages du siège, y compris la salle des serveurs.
                  </p>
                </div>
              </div>
            </div>

          </div>

          <button className="carousel-control-prev" type="button" data-bs-target="#carouselRealisation" data-bs-slide="prev">
            <span className="carousel-control-prev-icon bg-dark rounded-circle p-3" aria-hidden="true"></span>
            <span className="visually-hidden">Précédent</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#carouselRealisation" data-bs-slide="next">
            <span className="carousel-control-next-icon bg-dark rounded-circle p-3" aria-hidden="true"></span>
            <span className="visually-hidden">Suivant</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export default Realisations;
