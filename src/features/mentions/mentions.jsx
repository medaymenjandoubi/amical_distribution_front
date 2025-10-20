import React from "react";
import { Container, Typography, Box, Stack } from "@mui/material";
import { Navbar } from "../navigation/components/Navbar";
import { Footer } from "../footer/Footer";

export const Mentions = () => {
  return (
    <>
      {" "}
      <Navbar />
      <Box
        sx={{
          minHeight: "100vh",
          py: 8,
          background: `linear-gradient(160deg, #e8f5e9 0%, #ffffff 100%)`,
        }}
      >
        <Container maxWidth="md">
          <Typography
            variant="h3"
            align="center"
            gutterBottom
            sx={{ mb: 6, fontWeight: "bold", color: "#2e7d32" }}
          >
            MENTIONS LÉGALES
          </Typography>

          <Stack spacing={4}>
            {/* Éditeur du site */}
            <Box>
              <Typography variant="h5" gutterBottom fontWeight={600}>
                Éditeur du Site
              </Typography>
              <Typography>
                AMICAL DISTRIBUTION SASU au capital de 2 000 € <br />
                RCS Bobigny 878 641 307 <br />
                Siège social : 420 Clos de la Courtine, 93160 Noisy-le-Grand
              </Typography>
            </Box>

            {/* Président / Directeur de publication */}
            <Box>
              <Typography variant="h5" gutterBottom fontWeight={600}>
                Président et Directeur de la publication
              </Typography>
              <Typography>
                M. BENAMOR Abdelhafid <br />
                Né le 11/09/1976 à Djebel Messad (Algérie) <br />
                Domicilié au 131 Rue Edouard Branly, 93100 Montreuil
              </Typography>
            </Box>

            {/* Hébergement */}
            <Box>
              <Typography variant="h5" gutterBottom fontWeight={600}>
                Hébergement
              </Typography>
              <Typography>
                Nom de l'hébergeur : OVH <br />
                Adresse : 2 Rue Kellermann, 59100 Roubaix <br />
                Téléphone : +33 9 72 10 10 07
              </Typography>
            </Box>

            {/* Contacts */}
            <Box>
              <Typography variant="h5" gutterBottom fontWeight={600}>
                Contacts
              </Typography>
              <Typography>
                Email : contact@amicaldistribution.fr <br />
                Téléphone : +33 6 12 34 56 78
              </Typography>
            </Box>
          </Stack>
        </Container>
      </Box>
      <Footer/>
    </>
  );
};
