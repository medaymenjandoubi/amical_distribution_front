import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import {
  fetchProductByIdAsync,
  clearSelectedProduct,
  resetProductFetchStatus,
  selectSelectedProduct,
  selectProductFetchStatus,
} from "../ProductSlice";
import {
  addToCartAsync,
  resetCartItemAddStatus,
  selectCartItemAddStatus,
  selectCartItems,
} from "../../cart/CartSlice";
import { fetchReviewsByProductIdAsync, selectReviews } from "../../review/ReviewSlice";
import { Reviews } from "../../review/components/Reviews";
import {
  Box,
  Stack,
  Typography,
  Button,
  Chip,
  Rating,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { toast } from "react-toastify";
import Lottie from "lottie-react";
import { loadingAnimation, defaultThumbnail } from "../../../assets";
import { selectLoggedInUser } from "../../auth/AuthSlice";

export const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const product = useSelector(selectSelectedProduct);
  const productFetchStatus = useSelector(selectProductFetchStatus);
  const cartItems = useSelector(selectCartItems);
  const cartItemAddStatus = useSelector(selectCartItemAddStatus);
  const reviews = useSelector(selectReviews);
  const [quantity, setQuantity] = useState(1);
  const loggedInUser = useSelector(selectLoggedInUser);

  const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down("md"));

  const isProductAlreadyInCart = cartItems.some(
    (item) => item.product._id === id
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    dispatch(fetchProductByIdAsync(id));
    dispatch(fetchReviewsByProductIdAsync(id));

    return () => {
      dispatch(clearSelectedProduct());
      dispatch(resetProductFetchStatus());
      dispatch(resetCartItemAddStatus());
    };
  }, [id]);

  useEffect(() => {
    if (cartItemAddStatus === "fulfilled") toast.success("Produit ajouté au panier");
    if (cartItemAddStatus === "rejected") toast.error("Erreur lors de l'ajout !");
  }, [cartItemAddStatus]);

 const handleAddToCart = (quantity) => {
    const data = { user: loggedInUser?._id, product: id, quantity };
    dispatch(addToCartAsync(data));
  };

  const totalReviews = reviews.length;
  const avgRating =
    totalReviews > 0
      ? Math.ceil(reviews.reduce((a, b) => a + b.rating, 0) / totalReviews)
      : 0;

  if (productFetchStatus === "pending")
    return (
      <Stack alignItems="center" justifyContent="center" height="80vh">
        <Lottie animationData={loadingAnimation} />
      </Stack>
    );

  if (!product) return null;

  return (
    <Stack
      spacing={6}
      px={{ xs: 2, md: 8 }}
      py={6}
      sx={{
        backgroundColor: "#f8f8f3",
        minHeight: "100vh",
        alignItems: "center",
      }}
    >
      {/* === Détails du produit === */}
      <Stack
        direction={isSmall ? "column" : "row"}
        spacing={6}
        alignItems="center"
        sx={{
          width: "100%",
          maxWidth: "1200px",
          background: "#fff",
          borderRadius: "20px",
          boxShadow: "0 6px 18px rgba(0,0,0,0.05)",
          p: { xs: 2, md: 4 },
        }}
      >
        {/* Image principale */}
        <Box
          component="img"
          src={product.thumbnail?.Location || defaultThumbnail}
          alt={product.title}
          sx={{
            width: isSmall ? "100%" : 480,
            height: isSmall ? 300 : 420,
            borderRadius: "16px",
            objectFit: "cover",
          }}
        />

        {/* Infos produit */}
        <Stack spacing={2} width="100%">
          {/* Titre et marque */}
          <Typography variant="h4" fontWeight={700} color="text.primary">
            {product.title}
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            {product.brand}
          </Typography>

          {/* Badges */}
          <Stack direction="row" spacing={1} flexWrap="wrap">
            {product.isPopular && (
              <Chip label="Populaire" color="success" variant="outlined" />
            )}
            {product.isExclusive && (
              <Chip label="Exclusif" color="warning" variant="outlined" />
            )}
            {product.tags?.map((tag, i) => (
              <Chip key={i} label={tag} variant="outlined" />
            ))}
          </Stack>

          {/* Note et stock */}

<Stack direction="row" alignItems="center" spacing={2}>
  <Rating value={avgRating} readOnly />
  <Typography variant="body2">
    ({totalReviews || "Aucun"} avis)
  </Typography>
  <Typography
    sx={{
      color:
        product.stockQuantity <= 10
          ? "error.main"
          : product.stockQuantity <= 20
          ? "orange"
          : "green",
    }}
  >
    {product.stockQuantity >= 1000
      ? "À volonté"
      : product.stockQuantity > 0
      ? `En stock (${product.stockQuantity})`
      : "Rupture de stock"}
  </Typography>
</Stack>


          {/* Prix et nombre par paquet */}
          <Stack direction="row" alignItems="center" spacing={2}>
            <Typography variant="h5" fontWeight={700} color="success.main">
              €{product.price.toFixed(2)}
            </Typography>
            {product.nbrParPaquet > 1 && (
              <Typography variant="body2" color="text.secondary">
                {product.nbrParPaquet} unités par paquet
              </Typography>
            )}
          </Stack>

          {/* Description */}
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ lineHeight: 1.7 }}
          >
            {product.description}
          </Typography>
{/* === Boutons Ajouter au panier === */}
<Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
  {/* Bouton pour ajouter un colis */}
  <Button
    variant="contained"
    color="success"
    sx={{
      textTransform: "none",
      borderRadius: "12px",
      px: 3,
      py: 1.5,
    }}
    onClick={() => handleAddToCart(product.nbrParPaquet)}
    disabled={isProductAlreadyInCart || product.stockQuantity === 0}
  >
    {isProductAlreadyInCart
      ? "Déjà dans le panier"
      : "Ajouter un colis"}
  </Button>

  {/* Bouton pour ajouter une palette */}
  <Button
    variant="outlined"
    color="success"
    sx={{
      textTransform: "none",
      borderRadius: "12px",
      px: 3,
      py: 1.5,
    }}
    onClick={() => handleAddToCart(product.nbrParPaquet * 12)}
    disabled={isProductAlreadyInCart || product.stockQuantity === 0}
  >
    {isProductAlreadyInCart
      ? "Déjà dans le panier"
      : "Ajouter une palette"}
  </Button>
</Stack>

{/* Ligne d’info sur les quantités */}
<Typography
  variant="caption"
  color="text.secondary"
  sx={{ mt: 1, fontStyle: "italic" }}
>
  1 colis = {product.nbrParPaquet} unités • 1 palette = {product.nbrParPaquet * 12} unités
</Typography>


          {/* Caractéristiques */}
          <Stack spacing={1} mt={3}>
            <Typography fontWeight={600}>Caractéristiques :</Typography>
            <Typography variant="body2">
              • Catégorie : {product.category?.name || "Non spécifiée"}
            </Typography>
            <Typography variant="body2">
              • Type : {product.isLiquid ? "Liquide" : "Solide"}
            </Typography>
          </Stack>
        </Stack>
      </Stack>

      {/* === Section Avis === */}
      <Box sx={{ width: "100%", maxWidth: "1000px", mt: 4 }}>
        <Reviews productId={id} averageRating={avgRating} />
      </Box>
    </Stack>
  );
};
