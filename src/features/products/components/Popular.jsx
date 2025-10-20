import React, { useRef } from "react";
import {
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
  IconButton,
  Chip,
} from "@mui/material";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom"; // ✅ Import ajouté

export const PopularProductsCarousel = ({ products }) => {
  const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down("md"));
  const carouselRef = useRef();
  const navigate = useNavigate(); // ✅ Hook navigation

  // Filtrer uniquement les produits populaires
  const popularProducts = products.filter((p) => !p.isPopular);

  if (!popularProducts.length) return null;

  const scroll = (direction) => {
    if (carouselRef.current) {
      const cardWidth = isSmall ? 220 + 12 : 300 + 24;
      const scrollAmount = direction === "left" ? -cardWidth : cardWidth;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const containerWidth = isSmall ? 220 * 3 + 12 * 2 : 300 * 3 + 24 * 2;

  const handleNavigate = (id) => {
    navigate(`/product-details/${id}`); // ✅ Redirection dynamique
  };

  return (
    <Stack
      spacing={3}
      px={{ xs: 2, md: 4 }}
      mt={8}
      position="relative"
      alignItems="center"
    >
      {/* === Titre de section === */}
      <Stack alignItems="center" spacing={0.5}>
        <div
          style={{
            width: 150,
            height: 3,
            backgroundColor: "#00C853",
            borderRadius: 2,
          }}
        />
      </Stack>

      <div style={{ position: "relative", width: "100%", maxWidth: containerWidth }}>
        {/* === Bouton gauche === */}
        <IconButton
          onClick={() => scroll("left")}
          sx={{
            position: "absolute",
            top: "50%",
            left: -70,
            transform: "translateY(-50%)",
            backgroundColor: "rgba(0,0,0,0.6)",
            border: "1px solid rgba(255,255,255,0.3)",
            "&:hover": { backgroundColor: "rgba(0,0,0,0.8)" },
            zIndex: 2,
            width: 44,
            height: 44,
          }}
        >
          <ChevronLeftIcon style={{ width: 26, height: 26, color: "white" }} />
        </IconButton>

        {/* === Carousel === */}
        <div
          ref={carouselRef}
          style={{
            display: "flex",
            overflowX: "auto",
            gap: isSmall ? 12 : 24,
            scrollSnapType: "x mandatory",
            width: "100%",
            scrollbarWidth: "none",
            padding: "8px 50px",
          }}
        >
          {popularProducts.map((product) => (
            <div
              key={product._id}
              onClick={() => handleNavigate(product._id)} // ✅ Navigation ici
              style={{
                flex: "0 0 auto",
                width: isSmall ? 220 : 300,
                background: "rgba(20, 20, 20, 0.85)",
                backdropFilter: "blur(8px)",
                color: "#fff",
                overflow: "hidden",
                scrollSnapAlign: "center",
                cursor: "pointer",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.03)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: isSmall ? 150 : 200,
                }}
              >
                <img
                  src={product.thumbnail?.Location || ""}
                  alt={product.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    opacity: 0.9,
                    transition: "opacity 0.3s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = 1)}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = 0.9)}
                />
                <Chip
                  label="Populaire"
                  color="success"
                  size="small"
                  sx={{
                    position: "absolute",
                    top: 8,
                    left: 8,
                    backgroundColor: "rgba(0, 200, 83, 0.9)",
                    color: "white",
                    fontWeight: "bold",
                  }}
                />
              </div>
              <Stack p={2} spacing={0.5}>
                <Typography variant="subtitle1" fontWeight="bold" noWrap>
                  {product.title}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: "rgba(255,255,255,0.7)" }}
                  noWrap
                >
                  {product.brand}
                </Typography>
                <Typography variant="subtitle2" fontWeight="bold" color="success.main">
                  €{product.price.toFixed(2)}
                </Typography>
              </Stack>
            </div>
          ))}
        </div>

        {/* === Bouton droit === */}
        <IconButton
          onClick={() => scroll("right")}
          sx={{
            position: "absolute",
            top: "50%",
            right: -70,
            transform: "translateY(-50%)",
            backgroundColor: "rgba(0,0,0,0.6)",
            border: "1px solid rgba(255,255,255,0.3)",
            "&:hover": { backgroundColor: "rgba(0,0,0,0.8)" },
            zIndex: 2,
            width: 44,
            height: 44,
          }}
        >
          <ChevronRightIcon style={{ width: 26, height: 26, color: "white" }} />
        </IconButton>
      </div>
    </Stack>
  );
};
