import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="conteneur vide">
      <h1>{t.notFound.title}</h1>
      <p>{t.notFound.desc}</p>
      <Link to="/" className="btn btn-primaire">
        {t.notFound.backHome}
      </Link>
    </div>
  );
}

export default NotFound;
