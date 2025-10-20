import {
  Button,
  FormControl,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProductsAsync,
  resetProductFetchStatus,
  selectProductFetchStatus,
  selectProductIsFilterOpen,
  selectProductTotalResults,
  selectProducts,
  toggleFilters,
} from "../ProductSlice";
import { ProductCard } from "./ProductCard";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import AddIcon from "@mui/icons-material/Add";
import { selectBrands } from "../../brands/BrandSlice";
import { fetchAllCategoriesAsync, selectCategories } from "../../categories/CategoriesSlice";
import Pagination from "@mui/material/Pagination";
import { ITEMS_PER_PAGE } from "../../../constants";
import {
  createWishlistItemAsync,
  deleteWishlistItemByIdAsync,
  resetWishlistItemAddStatus,
  resetWishlistItemDeleteStatus,
  selectWishlistItemAddStatus,
  selectWishlistItemDeleteStatus,
  selectWishlistItems,
} from "../../wishlist/WishlistSlice";
import { selectLoggedInUser } from "../../auth/AuthSlice";
import { toast } from "react-toastify";
import { loadingAnimation } from "../../../assets";
import {
  resetCartItemAddStatus,
  selectCartItemAddStatus,
} from "../../cart/CartSlice";
import { motion } from "framer-motion";
import ClearIcon from "@mui/icons-material/Clear";
import Lottie from "lottie-react";
import { useNavigate } from "react-router-dom";
import { Navbar } from "../../navigation/components/Navbar";

const sortOptions = [
  { name: "Prix : du plus bas au plus élevé", sort: "price", order: "asc" },
  { name: "Prix : du plus élevé au plus bas", sort: "price", order: "desc" },
];

export const ProductList = () => {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({});
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const theme = useTheme();
  const is500 = useMediaQuery(theme.breakpoints.down(500));
  const is700 = useMediaQuery(theme.breakpoints.down(700));
  const is600 = useMediaQuery(theme.breakpoints.down(600));
  const is488 = useMediaQuery(theme.breakpoints.down(488));

  const dispatch = useDispatch();

  const products = useSelector(selectProducts);
  const totalResults = useSelector(selectProductTotalResults);
  const loggedInUser = useSelector(selectLoggedInUser);
  const productFetchStatus = useSelector(selectProductFetchStatus);
  const wishlistItems = useSelector(selectWishlistItems);
  const wishlistItemAddStatus = useSelector(selectWishlistItemAddStatus);
  const wishlistItemDeleteStatus = useSelector(selectWishlistItemDeleteStatus);
  const cartItemAddStatus = useSelector(selectCartItemAddStatus);
  const isProductFilterOpen = useSelector(selectProductIsFilterOpen);
  const categories = useSelector(selectCategories);
  const brands = useSelector(selectBrands);

  // Filtrer les produits selon la catégorie sélectionnée
  const filteredProducts = selectedCategory
    ? products.filter((product) => product.category === selectedCategory)
    : products;

  // --- Effets principaux ---
  useEffect(() => {
    dispatch(fetchAllCategoriesAsync());
  }, [dispatch]);

  useEffect(() => {
    const finalFilters = {
      ...filters,
      pagination: { page, limit: ITEMS_PER_PAGE },
      sort,
    };

    if (selectedCategory) {
      finalFilters["category"] = [selectedCategory];
    }

    if (!loggedInUser?.isAdmin) {
      finalFilters["user"] = true;
    }

    dispatch(fetchProductsAsync(finalFilters));
  }, [filters, page, sort, selectedCategory]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  // Gestion des notifications
  useEffect(() => {
    if (wishlistItemAddStatus === "fulfilled") toast.success("Produit ajouté à la liste de souhaits");
    else if (wishlistItemAddStatus === "rejected") toast.error("Erreur lors de l'ajout à la liste de souhaits !");
  }, [wishlistItemAddStatus]);

  useEffect(() => {
    if (wishlistItemDeleteStatus === "fulfilled") toast.success("Produit retiré de la liste de souhaits");
    else if (wishlistItemDeleteStatus === "rejected") toast.error("Erreur lors du retrait de la liste de souhaits !");
  }, [wishlistItemDeleteStatus]);

  useEffect(() => {
    if (cartItemAddStatus === "fulfilled") toast.success("Produit ajouté au panier");
    else if (cartItemAddStatus === "rejected") toast.error("Erreur lors de l'ajout au panier");
  }, [cartItemAddStatus]);

  useEffect(() => {
    if (productFetchStatus === "rejected") toast.error("Erreur lors de la récupération des produits");
  }, [productFetchStatus]);

  useEffect(() => {
    return () => {
      dispatch(resetProductFetchStatus());
      dispatch(resetWishlistItemAddStatus());
      dispatch(resetWishlistItemDeleteStatus());
      dispatch(resetCartItemAddStatus());
    };
  }, []);

  // Gestion des favoris
  const handleAddRemoveFromWishlist = (e, productId) => {
    if (e.target.checked) {
      const data = { user: loggedInUser?._id, product: productId };
      dispatch(createWishlistItemAsync(data));
    } else {
      const index = wishlistItems.findIndex((item) => item.product._id === productId);
      dispatch(deleteWishlistItemByIdAsync(wishlistItems[index]._id));
    }
  };

  const handleFilterClose = () => {
    dispatch(toggleFilters());
  };

  return (
    <>
      {productFetchStatus === "pending" ? (
        <Stack width={is500 ? "35vh" : "25rem"} height={"calc(100vh - 4rem)"} justifyContent={"center"} margin="auto">
          <Lottie animationData={loadingAnimation} />
        </Stack>
      ) : (
        <>
          <Navbar />

          {/* SIDEBAR FILTRES */}
          <motion.div
            style={{
              position: "fixed",
              backgroundColor: "white",
              height: "100vh",
              padding: "1rem",
              overflowY: "scroll",
              width: is500 ? "100vw" : "25rem",
              zIndex: 500,
            }}
            variants={{ show: { left: 0 }, hide: { left: -500 } }}
            initial={"hide"}
            transition={{ ease: "easeInOut", duration: 0.7, type: "spring" }}
            animate={isProductFilterOpen ? "show" : "hide"}
          >
            <Typography variant="h4" mb={2}>Catégories</Typography>
            <IconButton onClick={handleFilterClose} style={{ position: "absolute", top: 15, right: 15 }}>
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <ClearIcon fontSize="medium" />
              </motion.div>
            </IconButton>

            <Stack spacing={2} mt={3}>
              {categories.map((category, index) => (
                <Accordion key={index}>
                  <AccordionSummary expandIcon={<AddIcon />}>
                    <Typography
                      sx={{ cursor: "pointer" }}
                      onClick={() => setSelectedCategory(category._id)}
                    >
                      {category.name}
                    </Typography>
                  </AccordionSummary>
                </Accordion>
              ))}

              {selectedCategory && (
                <Button variant="contained" color="secondary" sx={{ mt: 2 }} onClick={() => setSelectedCategory(null)}>
                  Réinitialiser
                </Button>
              )}
            </Stack>
          </motion.div>

          {/* SECTION PRODUITS */}
          <Stack mb={"3rem"} mt={2}>
            {/* Options de tri */}
            <Stack flexDirection={"row"} justifyContent={"flex-end"} alignItems={"center"} mr={"2rem"} columnGap={5}>
              <FormControl sx={{ width: "12rem" }}>
                <InputLabel id="sort-dropdown">Trier</InputLabel>
                <Select
                  variant="standard"
                  labelId="sort-dropdown"
                  label="Sort"
                  onChange={(e) => setSort(e.target.value)}
                  value={sort}
                >
                  <MenuItem value={null}>Réinitialiser</MenuItem>
                  {sortOptions.map((option, i) => (
                    <MenuItem key={i} value={option}>
                      {option.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Stack>

            {/* Grille de produits */}
            <Grid container justifyContent={"center"} gap={is700 ? 1 : 2}>
              {filteredProducts.length > 0 ? (
                filteredProducts.map(
                  (product) =>
                    !product.isDeleted && (
                      <ProductCard
                        key={product._id}
                        id={product._id}
                        title={product.title}
                        thumbnail={product.thumbnail}
                        brand={product.brand?.name}
                        price={product.price}
                        handleAddRemoveFromWishlist={handleAddRemoveFromWishlist}
                        nbrParPaquet={product.nbrParPaquet}
                      />
                    )
                )
              ) : (
                <Typography variant="h6" color="gray">
                  Aucun produit trouvé pour cette catégorie.
                </Typography>
              )}
            </Grid>

            {/* Pagination */}
            <Stack alignSelf={is488 ? "center" : "flex-end"} mr={is488 ? 0 : 5} rowGap={2} p={is488 ? 1 : 0} mt={4}>
              <Pagination
                size={is488 ? "medium" : "large"}
                page={page}
                onChange={(e, p) => setPage(p)}
                count={Math.ceil(totalResults / ITEMS_PER_PAGE)}
                variant="outlined"
                shape="rounded"
              />
              <Typography textAlign={"center"}>
                Affichage {(page - 1) * ITEMS_PER_PAGE + 1} à{" "}
                {page * ITEMS_PER_PAGE > totalResults
                  ? totalResults
                  : page * ITEMS_PER_PAGE}{" "}
                sur {totalResults} produits
              </Typography>
            </Stack>
          </Stack>
        </>
      )}
    </>
  );
};
