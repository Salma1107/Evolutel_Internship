import 'bootstrap/dist/css/bootstrap.min.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';
import { useState } from 'react';

function Contact() {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: false,
            offset: 100
        });
    }, []);

    const [form, setForm] = useState({
        nom: '',
        email: '',
        telephone: '',
        message: ''
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        fetch('http://localhost/evolutel/public/save_message.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams(form).toString()
        })
        .then(response => response.text())
        .then(data => {
            alert('Message envoyé avec succès!');
            setForm({ nom: '', email: '', telephone: '', message: '' });
        })
        .catch(error => {
            alert('Erreur pour envoyer le message !');
            console.error(error);
        });
    };

    return (
        <section className="py-5 bg-light" id="contact">
            <div className="container" data-aos="fade-up">
                <h2 className="text-center mb-4">Contactez-nous</h2>

                <div className="row">
                    <div className="col-md-6 mb-4">
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label htmlFor="nom" className="form-label">Nom Complet</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="nom"
                                    name="nom"
                                    value={form.nom}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="email" className="form-label">Adresse Email</label>
                                <input
                                    type="email"
                                    className="form-control"
                                    id="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="telephone" className="form-label">Téléphone</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="telephone"
                                    name="telephone"
                                    value={form.telephone}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="message" className="form-label">Message</label>
                                <textarea
                                    name="message"
                                    id="message"
                                    className="form-control"
                                    rows="4"
                                    value={form.message}
                                    onChange={handleChange}
                                    required
                                ></textarea>
                            </div>
                            <button className="btn btn-danger" type="submit">Envoyer</button>
                        </form>
                    </div>

                    <div className="col-md-6">
                        <h5>Nos Coordonnées</h5>
                        <p><strong>Adresse :</strong> 33, Hay Najah, Bloc E, Magasin N° 1, Casablanca</p>
                        <p><strong>Téléphone :</strong> 05227-80849</p>

                        <div className="mt-4">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3326.3351332994553!2d-7.650993300000001!3d33.5186713!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda62df3a00d84d7%3A0x31956421c4ed01c2!2sEVOLUTEL!5e0!3m2!1sfr!2sma!4v1753673041205!5m2!1sfr!2sma"
                                width="100%"
                                height="250"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                title="Google Maps"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
