import React from "react";
import { Container, Typography, Box, Stack, Paper } from "@mui/material";
import { Footer } from "../footer/Footer";
import { Navbar } from "../navigation/components/Navbar";

export const Politiques = () => {
  const sections = [
    {
      title: "Collecte des données",
      content: "Amical Distribution collecte uniquement les données nécessaires à la gestion commerciale, à la facturation et à la communication. Ces données sont traitées conformément au RGPD (UE 2016/679) et à la loi Informatique et Libertés.",
    },
    {
      title: "Finalités",
      content: "• Gestion des commandes et réservations\n• Gestion administrative et comptable\n• Communication commerciale avec consentement",
    },
    {
      title: "Durée de conservation",
      content: "Les données sont conservées pour la durée nécessaire aux finalités du traitement, puis archivées selon la réglementation en vigueur.",
    },
    {
      title: "Droits des personnes",
      content: "Conformément au RGPD, chaque utilisateur dispose d’un droit d’accès, de rectification, de suppression, d’opposition et de limitation des données le concernant. Ces droits peuvent être exercés par écrit à : contact@amicaldistribution.fr",
    },
    {
      title: "Sécurité",
      content: "Amical Distribution applique les mesures techniques et organisationnelles appropriées pour protéger les données personnelles.",
    },
  ];

  return (
    <>
    <Navbar/>
    <Box
      sx={{
        minHeight: "100vh",
        py: 8,
        background: `linear-gradient(160deg, #e8f5e9 0%, #ffffff 100%)`,
      }}
    >
      <Container maxWidth="md">
        {/* Titre principal */}
        <Typography
          variant="h3"
          align="center"
          gutterBottom
          sx={{ mb: 6, fontWeight: "bold", color: "#2e7d32" }}
        >
          POLITIQUE DE CONFIDENTIALITÉ
        </Typography>

        <Stack spacing={4}>
          {sections.map((section, idx) => (
            <Paper
              key={idx}
              elevation={3}
              sx={{ p: 4, borderRadius: 3, backgroundColor: "#f1f8f3" }}
            >
              <Typography
                variant="h5"
                gutterBottom
                fontWeight={600}
                color="#2e7d32"
              >
                {section.title}
              </Typography>
              <Typography
                component="div"
                sx={{ whiteSpace: "pre-line", lineHeight: 1.6 }}
              >
                {section.content}
              </Typography>
            </Paper>
          ))}
        </Stack>
      </Container>
    </Box>
    <Footer/>
    </>
  );
};
