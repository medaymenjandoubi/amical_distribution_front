import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  GlobeAltIcon,
  TruckIcon,
  UserGroupIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";
import { Navbar } from "../features/navigation/components/Navbar";
import { Footer } from "../features/footer/Footer";
import { Stack, Typography, useMediaQuery, useTheme } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllCategoriesAsync, selectCategories } from "../features/categories/CategoriesSlice";
import agrobanner from "../assets/images/agrobanner.png";
import prixBanner from "../assets/images/prixBanner.png"
import istock from "../assets/images/istock.jpg"
import { useRef } from "react";

export const HomePage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const theme = useTheme();

  const categories = useSelector(selectCategories);
  const categoriesRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentService, setCurrentService] = useState(0);

  const slides = [
    {
      img: agrobanner,
      title: "Vente en Gros de Produits Agroalimentaires",
      desc: "Fournisseur professionnel de denrées alimentaires pour commerces, restaurants, et collectivités.",
      button: "Découvrir nos produits",
      action: () => navigate("/boutique"),
    },
    {
    img: prixBanner, 
    title: "Des Prix Compétitifs et Avantages Exclusifs",
    desc: "Bénéficiez de tarifs préférentiels sur une large gamme de produits, avec un rapport qualité-prix imbattable.",
    button: "Voir nos offres",
    action: () => navigate("/contact"),
  },
  {
img: istock,
    title: "Votre Partenaire Fiable pour la Distribution en Gros",
    desc: "Nous accompagnons les professionnels avec un service réactif, des stocks disponibles et une livraison rapide.",
    button: "Devenir partenaire",
    action: () => navigate("/contact"),
  },
  ];

  const services = [
    {
      icon: <GlobeAltIcon className="h-8 w-8 text-green-600 mb-4" />,
      title: "Import-Export Alimentaire",
      description: "Approvisionnement et distribution internationale de produits agroalimentaires sélectionnés.",
    },
    {
      icon: <TruckIcon className="h-8 w-8 text-green-600 mb-4" />,
      title: "Logistique & Livraison",
      description: "Réseau logistique performant pour des livraisons rapides et maîtrisées dans toute la France.",
    },
    {
      icon: <UserGroupIcon className="h-8 w-8 text-green-600 mb-4" />,
      title: "Conseil & Accompagnement",
      description: "Support personnalisé pour accompagner nos partenaires dans leurs besoins commerciaux.",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const nextService = () => setCurrentService((prev) => (prev + 1) % services.length);
  const prevService = () => setCurrentService((prev) => (prev - 1 + services.length) % services.length);

  useEffect(() => {
    dispatch(fetchAllCategoriesAsync());
  }, []);

  const topCategories = categories.slice(0, 5);

  return (
    <>
      <Navbar />


      {/* CARROUSEL */}
      <section className="relative w-full h-[85vh] overflow-hidden">
        <div
          className="flex transition-transform duration-700 ease-in-out h-full"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {/* Slide 1 */}
          <div
            className="flex-shrink-0 w-full h-full bg-cover bg-center relative"
            style={{ backgroundImage: `url(${agrobanner})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/70 flex flex-col justify-center items-center text-center text-white px-6">
              <h1 className="text-5xl md:text-6xl font-bold mb-4 tracking-tight">
                Vente en Gros de Produits Agroalimentaires
              </h1>
              <p className="text-lg max-w-2xl mx-auto text-gray-200">
                Fournisseur professionnel de denrées alimentaires pour commerces, restaurants, et collectivités.
              </p>
              <button
                className="mt-8 px-8 py-3 bg-green-600 hover:bg-green-700 rounded-full text-white font-semibold shadow-lg transition-all"
                onClick={() => navigate("/boutique")}
              >
                Découvrir nos produits
              </button>
            </div>
          </div>

          {/* Slide 2 */}
          <div
            className="flex-shrink-0 w-full h-full bg-cover bg-center relative"
            style={{ backgroundImage: `url(${prixBanner})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/70 flex flex-col justify-center items-center text-center text-white px-6">
              <h1 className="text-5xl md:text-6xl font-bold mb-4 tracking-tight">
                Des Prix Compétitifs et Avantages Exclusifs
              </h1>
              <p className="text-lg max-w-2xl mx-auto text-gray-200">
                Bénéficiez de tarifs préférentiels sur une large gamme de produits, avec un rapport qualité-prix imbattable.
              </p>
              <button
                className="mt-8 px-8 py-3 bg-green-600 hover:bg-green-700 rounded-full text-white font-semibold shadow-lg transition-all"
                onClick={() => categoriesRef.current?.scrollIntoView({ behavior: "smooth" })}
              >
                Voir nos offres
              </button>
            </div>
          </div>

          {/* Slide 3 */}
          <div
            className="flex-shrink-0 w-full h-full bg-cover bg-center relative"
            style={{ backgroundImage: `url(${istock})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/70 flex flex-col justify-center items-center text-center text-white px-6">
              <h1 className="text-5xl md:text-6xl font-bold mb-4 tracking-tight">
                Votre Partenaire Fiable pour la Distribution en Gros
              </h1>
              <p className="text-lg max-w-2xl mx-auto text-gray-200">
                Nous accompagnons les professionnels avec un service réactif, des stocks disponibles et une livraison rapide.
              </p>
              <button
                className="mt-8 px-8 py-3 bg-green-600 hover:bg-green-700 rounded-full text-white font-semibold shadow-lg transition-all"
                onClick={() => navigate("/contact")}
              >
                Devenir partenaire
              </button>
            </div>
          </div>
        </div>

        {/* Flèches navigation */}
        <button
          onClick={() => setCurrentSlide((prev) => (prev - 1 + 3) % 3)}
          className="absolute left-6 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/60 p-3 rounded-full text-white transition"
        >
          <ChevronLeftIcon className="h-6 w-6" />
        </button>
        <button
          onClick={() => setCurrentSlide((prev) => (prev + 1) % 3)}
          className="absolute right-6 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/60 p-3 rounded-full text-white transition"
        >
          <ChevronRightIcon className="h-6 w-6" />
        </button>
      </section>

{/* Presentation Section */}
<section className="bg-white py-20 px-6">
  <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
    {/* Left Text */}
    <div className="space-y-6">
      <h2 className="text-4xl md:text-5xl font-bold text-green-800 leading-snug">
        Fournisseur agroalimentaire <br /> pour les professionnels
      </h2>
      <p className="text-gray-700 text-lg">
        AMICAL DISTRIBUTION est une société spécialisée dans le commerce de gros de produits agroalimentaires destinés exclusivement aux professionnels. Qualité, fiabilité et service client sont nos priorités.
      </p>
      <div className="mt-4 flex flex-wrap gap-4">
        <button
          className="px-8 py-4 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-full shadow-lg transition duration-300"
          onClick={() => navigate("/about")}
        >
          À propos de nous ?
        </button>

      </div>
    </div>

    {/* Right Info Cards */}
    <div className="space-y-6">
      <div className="flex items-start gap-4 bg-green-50 p-6 rounded-xl shadow hover:shadow-lg transition duration-300">
        <div className="text-green-700 text-3xl">✅</div>
        <div>
          <h3 className="text-xl font-semibold mb-2 text-green-800">Qualité & fiabilité</h3>
          <p className="text-gray-700">
            Nos produits sont sélectionnés rigoureusement pour garantir fraîcheur, traçabilité et conformité aux normes alimentaires européennes.
          </p>
        </div>
      </div>
      <div className="flex items-start gap-4 bg-green-50 p-6 rounded-xl shadow hover:shadow-lg transition duration-300">
        <div className="text-green-700 text-3xl">🚚</div>
        <div>
          <h3 className="text-xl font-semibold mb-2 text-green-800">Livraison rapide</h3>
          <p className="text-gray-700">
            Nous assurons une livraison rapide et fiable pour que vos stocks soient toujours disponibles.
          </p>
        </div>
      </div>
      <div className="flex items-start gap-4 bg-green-50 p-6 rounded-xl shadow hover:shadow-lg transition duration-300">
        <div className="text-green-700 text-3xl">💼</div>
        <div>
          <h3 className="text-xl font-semibold mb-2 text-green-800">Service dédié</h3>
          <p className="text-gray-700">
            Une équipe professionnelle est à votre disposition pour répondre à toutes vos questions et besoins.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>



<section className="bg-gray-50 py-16 px-6">
  <div className="max-w-6xl mx-auto text-center">
    <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">
      Autres Services Disponibles
    </h2>
    <p className="text-gray-700 text-lg mb-12">
      En complément de notre activité principale de distribution alimentaire, nous proposons également des services d’import-export, de logistique et d’accompagnement commercial.
    </p>

    {/* Grid des services */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
      {services.map((service, index) => (
        <div
          key={index}
          className="relative bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transform hover:-translate-y-3 hover:scale-105 transition-all duration-500 overflow-hidden group"
        >
          {/* Gradient en arrière-plan */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-green-200 rounded-full opacity-20 group-hover:opacity-40 transition duration-500"></div>
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-green-300 rounded-full opacity-20 group-hover:opacity-40 transition duration-500"></div>

          {/* Icone dans cercle */}
          <div className="flex justify-center mb-6">
            <div className="bg-green-100 text-green-700 p-5 rounded-full text-4xl shadow-md transform transition group-hover:scale-110">
              {service.icon}
            </div>
          </div>

          <h3 className="text-xl font-bold mb-3 text-green-800 group-hover:text-green-600 transition-colors">
            {service.title}
          </h3>
          <p className="text-gray-700 text-sm">
            {service.description}
          </p>
        </div>
      ))}
    </div>

    {/* Texte et bouton pour services sur demande */}
    <div className="mt-8 space-y-4">
      <p className="text-gray-700 text-lg">
        Ces services sont disponibles sous demande de nos partenaires. Pour en bénéficier, veuillez nous contacter via notre formulaire et nous reviendrons vers vous dans les plus brefs délais.
      </p>
      <button
        className="px-8 py-4 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-full shadow-lg transition duration-300"
        onClick={() => navigate("/demanderDevis")}
      >
        Demander un devis
      </button>
    </div>
  </div>
</section>




<section ref={categoriesRef} className="py-14 px-4 bg-gray-50">
  <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-xl px-6 md:px-10 py-10">
    {/* Titre centré */}
    <div className="text-center mb-10">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
        Nos Meilleures
        <span className="ml-2 bg-green-600 text-white px-3 py-1 font-semibold rounded">
          Catégories
        </span>
      </h2>
      <p className="text-gray-500 text-md mt-2">
        Une sélection de nos meilleures catégories de produits disponibles.
      </p>
    </div>

    {/* Cartes alignées sur une seule ligne avec scroll horizontal si besoin */}
    <div className="flex overflow-x-auto space-x-6 hide-scrollbar">
      {topCategories.map((category) => (
        <div
          key={category._id}
          className="min-w-[220px] max-w-[240px] bg-gradient-to-b from-white to-green-50 rounded-2xl shadow-md cursor-pointer overflow-hidden transform transition-all duration-500 hover:scale-105 hover:shadow-2xl"
        >
          {/* Image */}
          <div className="relative w-full h-44 bg-white flex items-center justify-center overflow-hidden">
            <img
              src={category.thumbnail?.Location || "/placeholder.png"}
              alt={category.name}
              className="object-contain max-h-36 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
          </div>

          {/* Contenu */}
          <div className="text-center py-5 px-4">
            <h3 className="text-lg font-bold text-gray-800 mb-1">{category.name}</h3>
            <p className="text-sm text-gray-600">Remise jusqu'à {category.discountPercentage}%</p>
            <p className="text-sm text-gray-500 mt-1">REF: {category._id.slice(-10)}</p>
            <p className="text-sm text-gray-500 mt-1">TVA: 5.5%</p>
{category?._id && (
  <Link
    to={`/collection/${category._id}`}
    className="mt-4 w-full block text-center bg-green-500 hover:bg-green-700 font-semibold py-2 transition-all duration-300 rounded text-white"
  >
    Voir la sélection
  </Link>
)}



          </div>
        </div>
      ))}
    </div>
  </div>
</section>


{/* Top Info Bar Premium */}
<section className="w-full flex h-16 shadow-lg mb-8">
  {/* Left side - 60% */}
  <div className="w-3/5 bg-white flex items-center justify-center md:justify-start px-6 gap-6 text-gray-800 font-semibold text-sm relative
                  bg-[repeating-linear-gradient(45deg,#d4f7d4, #d4f7d4 10px, #ffffff 10px, #ffffff 20px)]
                  transition-shadow duration-300 hover:shadow-xl">
    {/* Icon livraison avec animation */}
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5 text-green-600 animate-bounce-slow"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.6 8h13.2L17 13M7 13V6h13v7M5 21h2m10 0h2"
      />
    </svg>

    <span>GROSSISTE ALIMENTAIRE POUR LES PROFESSIONNELS</span>

    <span className="text-green-600 font-bold">/</span>

    {/* Icon cadeau / livraison offerte avec animation */}
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5 text-green-600 animate-pulse"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>

    <span>Livraison offerte à partir de 1090 €</span>
  </div>

  {/* Right side - 40% */}
  <div className="w-2/5 bg-gradient-to-r from-green-600 to-green-700 flex items-center justify-center md:justify-end px-6 text-white font-semibold text-sm gap-3 relative overflow-hidden
                  hover:shadow-xl transition-shadow duration-300">
    {/* Mailbox icon with subtle animation */}
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5 animate-bounce-slow"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m-18 0v8a2 2 0 002 2h14a2 2 0 002-2V8m-18 0l9 6 9-6"
      />
    </svg>

    {/* Contact text */}
    <span>
      BESOIN D'AIDE ?
      <a
        href="/contact"
        className="ml-2 px-3 py-1 border-2 border-white rounded-full hover:bg-white hover:text-green-700 transition-all duration-300 font-semibold"
      >
        Contactez-nous
      </a>
      <span className="ml-2 hidden sm:inline">ou appelez-nous au {process.env.REACT_APP_CONTACT_PHONE}</span>
    </span>
  </div>
</section>


      <Footer />
    </>
  );
};

