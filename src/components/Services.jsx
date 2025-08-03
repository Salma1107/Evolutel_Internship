import 'bootstrap/dist/css/bootstrap.min.css';
import { FaFire, FaLock, FaParking, FaBroadcastTower, FaBell, FaTv, FaNetworkWired } from 'react-icons/fa';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';

function Services() {
    useEffect(()=>{
        AOS.init({
            duration: 1000,
            once: false,
            offset: 100
        });
    },[]);
  const services = [
    {
      icon: <FaFire size={40} />,
      title: "Détection Incendie",
      description: "Systèmes d’alerte rapide contre les départs de feu."
    },
    {
      icon: <FaLock size={40} />,
      title: "Contrôle d'accès",
      description: "Accès sécurisé par badge, code ou biométrie."
    },
    {
      icon: <FaParking size={40} />,
      title: "Gestion des Parkings",
      description: "Contrôle des entrées et sorties avec vidéosurveillance."
    },
    {
      icon: <FaBroadcastTower size={40} />,
      title: "Sonorisation",
      description: "Systèmes audio pour annonces, musique et alertes."
    },
    {
      icon: <FaBell size={40} />,
      title: "Alarme Intrusion",
      description: "Détection des intrusions et alertes instantanées."
    },
    {
      icon: <FaTv size={40} />,
      title: "Télédiffusion",
      description: "Distribution de signaux TV dans vos locaux."
    },
    {
      icon: <FaNetworkWired size={40} />,
      title: "Précâblage Informatique",
      description: "Installation de réseaux informatiques structurés."
    }
  ];

  return (
    <section className="py-5 bg-light text-center" id="services">
      <div className="container">
        <h2 className="mb-5 fw-bold text-dark">Nos Services</h2>
        <div className="row justify-content-center">
          {services.map((service, index) => (
            <div key={index} className="col-md-4 mb-4">
              <div className="card h-100 shadow-sm p-4">
                <div className="mb-3 text-dark">{service.icon}</div>
                <h4 className="fw-bold">{service.title}</h4>
                <p>{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
