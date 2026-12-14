import photo1 from '../assets/photos/p1-detail1.jpg';
import photo2 from '../assets/photos/p2-main.jpg';
import photo3 from '../assets/photos/p3-detail1.jpg';
import photo4 from '../assets/photos/p4-detail1.jpg';
import photo5 from '../assets/photos/p6-detail2.jpg';
import photo6 from '../assets/photos/p2-detail2.jpg';
import photo7 from '../assets/photos/p3-main.jpg';
import photo8 from '../assets/photos/p4-main.jpg';

export const categories = ['Poterie', 'Tapis', 'Bijoux', 'Paniers'];

export const produits = [
  {
    id: 1,
    image: photo1,
    nom: 'Vase en céramique',
    categorie: 'Poterie',
    prix: 450,
    materiau: 'Céramique',
    origine: 'Safi',
    description: 'Vase émaillé, façonné et décoré à la main, aux motifs géométriques inspirés de la poterie amazighe.',
    dimensions: 'Hauteur 28 cm, diamètre 14 cm',
    entretien: 'Essuyer avec un chiffon doux et humide. Éviter le lave-vaisselle.',
    savoirFaire: 'Modelé au tour, puis cuit deux fois et peint à la main par des artisans potiers.'
  },
  {
    id: 2,
    image: photo2,
    nom: 'Tapis amazigh',
    categorie: 'Tapis',
    prix: 1200,
    materiau: 'Laine',
    origine: 'Moyen Atlas',
    description: 'Tapis en laine tissé à la main, orné de losanges et de formes géométriques traditionnelles.',
    dimensions: '120 cm × 80 cm',
    entretien: 'Aspirer régulièrement. Nettoyage à sec recommandé.',
    savoirFaire: 'Tissé sur un métier vertical, selon des motifs transmis de génération en génération.'
  },
  {
    id: 3,
    image: photo3,
    nom: 'Collier amazigh',
    categorie: 'Bijoux',
    prix: 680,
    materiau: 'Argent et émail',
    origine: 'Tiznit',
    description: 'Collier en argent serti d’émail coloré, inspiré des parures amazighes du Sud marocain.',
    dimensions: 'Longueur 45 cm',
    entretien: 'Ranger à l’abri de l’humidité. Polir avec un chiffon sec.',
    savoirFaire: 'Argent travaillé au marteau, puis émaillé à la main par des bijoutiers de Tiznit.'
  },
  {
    id: 4,
    image: photo4,
    nom: 'Sac tressé',
    categorie: 'Paniers',
    prix: 890,
    materiau: 'Raphia et cuir',
    origine: 'Essaouira',
    description: 'Sac tressé en raphia naturel avec anses en cuir, léger et résistant.',
    dimensions: '35 cm × 30 cm × 15 cm',
    entretien: 'Nettoyer avec une brosse douce. Éviter l’eau.',
    savoirFaire: 'Raphia tressé à la main, anses en cuir cousues par des maroquiniers locaux.'
  },
  {
    id: 5,
    image: photo5,
    nom: 'Tajine décoratif',
    categorie: 'Poterie',
    prix: 380,
    materiau: 'Terre cuite',
    origine: 'Salé',
    description: 'Tajine en terre cuite peint à la main, utilisable comme pièce décorative.',
    dimensions: 'Diamètre 30 cm, hauteur 22 cm',
    entretien: 'Laver à la main à l’eau tiède, sans produit abrasif.',
    savoirFaire: 'Terre façonnée à la main, séchée au soleil puis cuite au four traditionnel.'
  },
  {
    id: 6,
    image: photo6,
    nom: 'Tapis Boujaad',
    categorie: 'Tapis',
    prix: 1500,
    materiau: 'Laine',
    origine: 'Boujaad',
    description: 'Tapis aux couleurs vives et aux motifs libres, typique de la région de Boujaad.',
    dimensions: '160 cm × 100 cm',
    entretien: 'Secouer et aspirer. Nettoyage à sec recommandé.',
    savoirFaire: 'Nouage manuel de la laine par des tisseuses de la région.'
  },
  {
    id: 7,
    image: photo7,
    nom: 'Bracelet berbère',
    categorie: 'Bijoux',
    prix: 320,
    materiau: 'Argent',
    origine: 'Anti-Atlas',
    description: 'Bracelet rigide en argent gravé de motifs géométriques amazighs.',
    dimensions: 'Diamètre 6 cm, largeur 2 cm',
    entretien: 'Polir avec un chiffon doux. Éviter le contact avec les parfums.',
    savoirFaire: 'Gravé à la main au burin par des artisans de l’Anti-Atlas.'
  },
  {
    id: 8,
    image: photo8,
    nom: 'Panier en doum',
    categorie: 'Paniers',
    prix: 260,
    materiau: 'Feuilles de doum',
    origine: 'Souss',
    description: 'Panier en feuilles de palmier doum, pratique pour le rangement et la décoration.',
    dimensions: 'Diamètre 32 cm, hauteur 25 cm',
    entretien: 'Dépoussiérer avec un chiffon sec.',
    savoirFaire: 'Feuilles de doum séchées puis tressées en spirale par des artisanes du Souss.'
  }
];
