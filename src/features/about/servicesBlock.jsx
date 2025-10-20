import React, { useRef, useEffect, useState } from "react";
import { Container, Typography, Button, Box, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";
import service1 from "../../assets/images/service1.png";
import service2 from "../../assets/images/transport.webp";
import service3 from "../../assets/images/service3.png";

export const ServicesBlock = () => {
  const navigate = useNavigate();
  const [visibleCards, setVisibleCards] = useState([]);

  const services = [
    {
      title: "Distribution agroalimentaire",
      description:
        "Import & Export, produits exotiques pour l'Europe, Afrique, Asie, exportation vers enseignes ethniques.",
      image: service1,
    },
    {
      title: "Logistique et Livraison",
      description:
        "Livraison sur RDV, suivi email/SMS, transporteurs professionnels, regroupement multi-produits possible.",
      image: service2,
    },
    {
      title: "Conseils & accompagnement",
      description:
        "Étude personnalisée, gamme adaptée, tarifs dégressifs, interlocuteur unique, veille marché continue.",
      image: service3,
    },
  ];

  const cardRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.dataset.index);
          if (entry.isIntersecting && !visibleCards.includes(index)) {
            setVisibleCards((prev) => [...prev, index]);
          }
        });
      },
      { threshold: 0.2 }
    );

    cardRefs.current.forEach((ref, index) => {
      if (ref) ref.dataset.index = index;
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, [visibleCards]);

  // Bulles décoratives
  const bulles = [
    { top: "10%", left: "80%", size: 200, opacity: 0.15 },
    { top: "40%", left: "10%", size: 150, opacity: 0.1 },
    { top: "70%", left: "60%", size: 250, opacity: 0.12 },
    { top: "25%", left: "50%", size: 100, opacity: 0.08 },
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        position: "relative",
        py: 6,
        backgroundColor: "white",
        overflow: "hidden",
      }}
    >
      {/* Bulles décoratives */}
      {bulles.map((bulle, index) => (
        <Box
          key={index}
          sx={{
            position: "absolute",
            top: bulle.top,
            left: bulle.left,
            width: bulle.size,
            height: bulle.size,
            borderRadius: "50%",
            backgroundColor: "#00FF55",
            opacity: bulle.opacity,
            zIndex: 0,
          }}
        />
      ))}

      <Container maxWidth="md" sx={{ position: "relative", zIndex: 1 }}>
        <Typography
          variant="h4"
          align="center"
          gutterBottom
          sx={{ mb: 5, color: "#1a1a1a", fontWeight: 600 }}
        >
          Nos Services
        </Typography>

        {/* Cartes empilées */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {services.map((service, index) => (
            <Paper
              key={index}
              ref={(el) => (cardRefs.current[index] = el)}
              elevation={3}
              sx={{
                borderRadius: 3,
                overflow: "hidden",
                position: "relative",
                height: 250,
                transform: visibleCards.includes(index)
                  ? "translateY(0)"
                  : "translateY(30px)",
                opacity: visibleCards.includes(index) ? 1 : 0,
                transition: "opacity 0.8s ease-out, transform 0.8s ease-out",
              }}
            >
              <Box
                sx={{
                  height: "100%",
                  backgroundImage: `url(${service.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  position: "relative",
                }}
              >
                {/* Overlay permanent */}
                <Box
                  sx={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    backgroundColor: "rgba(0,0,0,0.6)",
                    color: "white",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    textAlign: "center",
                    p: 2,
                    opacity: 1,
                  }}
                >
                  <Typography variant="h6" gutterBottom>
                    {service.title}
                  </Typography>
                  <Typography variant="body2">{service.description}</Typography>
                </Box>

                {/* Title en bas */}
                <Box
                  sx={{
                    position: "absolute",
                    bottom: 0,
                    width: "100%",
                    background:
                      "linear-gradient(0deg, rgba(0,0,0,0.6), rgba(0,0,0,0))",
                    color: "white",
                    p: 1,
                    textAlign: "center",
                  }}
                >
                  <Typography variant="subtitle1">{service.title}</Typography>
                </Box>
              </Box>
            </Paper>
          ))}
        </Box>

        {/* Remarque sur le devis */}
        <Box
          sx={{
            mt: 5,
            p: 3,
            border: "1px solid #ccc",
            borderRadius: 2,
            backgroundColor: "#f9f9f9",
          }}
        >
          <Typography variant="h6" gutterBottom>
            Devis obligatoire avant toute commande
          </Typography>
          <Typography variant="body2" sx={{ mb: 2 }}>
            Afin de garantir un service sur-mesure, toute commande doit faire
            l’objet d’une demande de devis préalable. Cela permet :
          </Typography>
          <Typography component="ul" sx={{ pl: 2, "& li": { mb: 1 } }}>
            <li>Vérification des disponibilités</li>
            <li>Proposition tarifaire personnalisée</li>
            <li>Optimisation de la logistique</li>
            <li>Prise en charge adaptée à vos besoins</li>
          </Typography>
        </Box>

        {/* Bouton */}
        <Box sx={{ textAlign: "center", mt: 4 }}>
        <button
        className="px-8 py-4 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-full shadow-lg transition duration-300"
        onClick={() => navigate("/demanderDevis")}
      >
        Demander un devis
      </button>
        </Box>
      </Container>
    </Box>
  );
};
