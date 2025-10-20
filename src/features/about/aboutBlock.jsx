import React from "react";
import { Container, Typography, Paper, Stack } from "@mui/material";

export const AboutBlock = () => {
  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Paper
        elevation={3}
        sx={{
          p: 4,
          borderRadius: 3,
          backgroundColor: "#e8f5e9", // vert clair thème Amical
        }}
      >
        <Stack spacing={2}>
          <Typography variant="h4" gutterBottom color="#2e7d32">
            À propos de AMICAL DISTRIBUTION
          </Typography>

          <Typography variant="body1" paragraph>
            Créer en 2019 et immatriculée au RCS de Bobigny, AMICAL DISTRIBUTION est une société dynamique et ambitieuse, dirigée par M. BENAMOR Abdelhafid. Implantée à Noisy-le-Grand, notre entreprise est spécialisée dans la distribution en gros de produits agroalimentaires et les activités d’import-export, au service des professionnels exigeants sur tout le territoire français.
          </Typography>

          <Typography variant="h5" gutterBottom color="#2e7d32" sx={{ mt: 2 }}>
            Notre cœur de métier : la distribution alimentaire et l’import-export
          </Typography>

          <Typography variant="body1" paragraph>
            Nous concentrons notre activité sur deux pôles stratégiques :
          </Typography>

          <Typography variant="body1" component="ul">
            <li>
              Distribution en gros de produits alimentaires secs, boissons, spécialités internationales et ethniques, destinée aux professionnels (commerces, restaurants, collectivités…).
            </li>
            <li>
              Import-export de produits exotiques issus de différents continents, avec une logistique maîtrisée et une conformité douanière rigoureuse.
            </li>
          </Typography>

          <Typography variant="h5" gutterBottom color="#2e7d32" sx={{ mt: 2 }}>
            Nos engagements
          </Typography>

          <Typography variant="body1" component="ul">
            <li>Chaque commande débute par un devis personnalisé.</li>
            <li>Des prix justes et une disponibilité maîtrisée.</li>
            <li>Une logistique optimisée et un suivi réactif.</li>
            <li>Une relation commerciale basée sur la confiance et la transparence.</li>
          </Typography>

          <Typography variant="h5" gutterBottom color="#2e7d32" sx={{ mt: 2 }}>
            Informations sur la société
          </Typography>

          <Typography variant="body1" component="ul">
            <li>Nom de la société : AMICAL DISTRIBUTION</li>
            <li>Dirigeant : M. BENAMOR Abdelhafid</li>
            <li>Année de création : 2019</li>
            <li>Adresse : Noisy-le-Grand, France</li>
            <li>RCS : Bobigny</li>
          </Typography>

          <Typography variant="body1" paragraph>
            Depuis sa création, AMICAL DISTRIBUTION s’efforce d’être un partenaire fiable, en proposant des solutions d’approvisionnement efficaces, une sélection de produits exigeante, et un accompagnement sur-mesure pour chacun de ses clients.
          </Typography>
        </Stack>
      </Paper>
    </Container>
  );
};
