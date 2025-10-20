import * as React from "react";
import {
  Box,
  Grid,
  Typography,
  Stack,
  IconButton,
  Button,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import {
  FaCcVisa,
  FaCcMastercard,
  FaCcAmex,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaPaypal,
} from "react-icons/fa";
import { SiGooglepay, SiApple } from "react-icons/si";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectCategories } from "../categories/CategoriesSlice";

export const Footer = ({ topCategories }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const navigate = useNavigate();
  const categories = useSelector(selectCategories);

  const socialLinks = [
    { icon: <FaFacebookF />, link: "https://www.facebook.com" },
    { icon: <FaInstagram />, link: "https://www.instagram.com" },
    { icon: <FaTwitter />, link: "https://www.twitter.com" },
  ];

  const paymentMethods = [
    { icon: <FaCcVisa size={24} />, label: "Visa" },
    { icon: <FaCcMastercard size={24} />, label: "Mastercard" },
    { icon: <FaCcAmex size={24} />, label: "Amex" },
    { icon: <FaPaypal size={24} />, label: "PayPal" },
    { icon: <SiGooglepay size={24} />, label: "Google Pay" },
    { icon: <SiApple size={24} />, label: "Apple Pay" },
  ];

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(12px)",
        color: "#1F2937",
        px: { xs: 4, md: 12 },
        py: 14,
        mt: 12,
        fontFamily: "'Roboto', sans-serif",
        borderTop: "5px solid #84CC16",
        borderRadius: 3,
      }}
    >
      <Grid container spacing={8}>
        {/* Logo & Description */}
        <Grid item xs={12} md={4}>
          <Typography variant="h6" fontWeight="bold" gutterBottom sx={{ color: "#84CC16" }}>
            AMICAL DISTRIBUTION
          </Typography>
          <Typography variant="body2" sx={{ mb: 4 }}>
            Fournisseur agroalimentaire pour les professionnels. Livraison rapide et service client disponible.
          </Typography>
          <Stack direction="row" spacing={2}>
            {socialLinks.map((social, idx) => (
              <IconButton
                key={idx}
                component="a"
                href={social.link}
                target="_blank"
                sx={{
                  bgcolor: "rgba(255,255,255,0.15)",
                  backdropFilter: "blur(6px)",
                  color: "#1F2937",
                  transition: "all 0.4s",
                  "&:hover": {
                    bgcolor: "#84CC16",
                    color: "white",
                    transform: "translateY(-6px) scale(1.2)",
                    boxShadow: "0 12px 24px rgba(0,0,0,0.25)",
                  },
                }}
              >
                {social.icon}
              </IconButton>
            ))}
          </Stack>
        </Grid>

        {/* Liens rapides & Juridique */}
        <Grid item xs={6} md={3}>
          <Typography fontWeight="bold" gutterBottom sx={{ color: "#84CC16" }}>
            Liens rapides
          </Typography>
          <Stack spacing={1}>
            {[
              { label: "Accueil", path: "/" },
              { label: "Boutique", path: "/boutique" },
              { label: "Services", path: "/services" },
              { label: "Contact", path: "/contact" },
            ]?.map((link) => (
              <Typography
                key={link.label}
                variant="body2"
                sx={{
                  cursor: "pointer",
                  color: "#1F2937",
                  "&:hover": {
                    color: "#84CC16",
                    transform: "translateX(6px)",
                    transition: "all 0.3s",
                  },
                }}
                onClick={() => navigate(link.path)}
              >
                {link.label}
              </Typography>
            ))}
          </Stack>
        </Grid>

        {/* Categories */}
        <Grid item xs={6} md={3}>
          <Typography fontWeight="bold" gutterBottom sx={{ color: "#84CC16" }}>
            Catégories
          </Typography>
          <Stack spacing={1}>
            {categories?.map((category) => (
              <Typography
                key={category._id}
                variant="body2"
                sx={{
                  cursor: "pointer",
                  color: "#1F2937",
                  "&:hover": {
                    color: "#84CC16",
                    transform: "translateX(6px)",
                    transition: "all 0.3s",
                  },
                }}
                onClick={() => navigate(`/boutique/${category._id}`)}
              >
                {category.name}
              </Typography>
            ))}
          </Stack>
        </Grid>

        {/* Moyens de paiement */}
        <Grid item xs={12} md={2}>
          <Typography fontWeight="bold" gutterBottom sx={{ color: "#84CC16" }}>
            Moyens de paiement
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap">
            {paymentMethods.map((method, idx) => (
              <IconButton
                key={idx}
                aria-label={method.label}
                sx={{
                  bgcolor: "rgba(255,255,255,0.2)",
                  borderRadius: 3,
                  p: 1,
                  m: 0.5,
                  backdropFilter: "blur(6px)",
                  transition: "all 0.3s",
                  "&:hover": {
                    bgcolor: "#84CC16",
                    color: "white",
                    transform: "translateY(-6px) scale(1.2)",
                    boxShadow: "0 12px 24px rgba(0,0,0,0.25)",
                  },
                }}
              >
                {method.icon}
              </IconButton>
            ))}
          </Stack>
        </Grid>
      </Grid>
  <Stack
    direction="row"
    spacing={4}
    justifyContent="center"
    alignItems="center"
    sx={{
      bgcolor: "#1F2937", // gris foncé/noir
      py: 1,
      borderRadius: 1,
      mb: 1,
      mt:5,
    }}
  >
    {[
      { label: "Mentions légales", path: "/mentions-legales" },
      { label: "Conditions générales", path: "/conditions" },
      { label: "Politique de confidentialité", path: "/politiques" },
    ].map((link) => (
      <Typography
        key={link.label}
        variant="body2"
        sx={{
          cursor: "pointer",
          color: "#D1D5DB", // gris clair
          "&:hover": { color: "#84CC16", textDecoration: "underline" },
        }}
        onClick={() => navigate(link.path)}
      >
        {link.label}
      </Typography>
    ))}
  </Stack>
      {/* Bas de page */}
      <Box textAlign="center" mt={12}>
        <Typography fontSize="0.85rem" color="#4B5563">
          © {new Date().getFullYear()} AMICAL DISTRIBUTION. Tous droits réservés.
        </Typography>
      </Box>
    </Box>
  );
};
