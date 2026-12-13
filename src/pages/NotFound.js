import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="conteneur vide">
      <h1>404 - Page non trouvée</h1>
      <p>Désolé, la page que vous cherchez n’existe pas.</p>
      <Link to="/" className="btn btn-primaire">
        Retour à l’accueil
      </Link>
    </div>
  );
}

export default NotFound;
