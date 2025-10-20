import React, { useEffect, useState } from "react";
import {
  Stack,
  Typography,
  TextField,
  Button,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { Navbar } from "../navigation/components/Navbar";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  fetchProductsAsync,
  selectProducts,
  selectProductTotalResults,
} from "./ProductSlice";
import {
  fetchAllCategoriesAsync,
  selectCategories,
} from "../categories/CategoriesSlice";
import { FiltersBar } from "./components/FiltersBar";
import { CategorySidebar } from "./components/CategorySidebar";
import { ProductGrid } from "./components/ProductGrid";
import { PaginationControl } from "./components/PaginationControl";
import { motion } from "framer-motion";
import { ITEMS_PER_PAGE } from "../../constants";
import farineBanner from "../../assets/images/farinebanner.png";
import bannerAmical from "../../assets/images/bannerAmical.png";
import { PopularProductsCarousel } from "./components/Popular";
import { Footer } from "../footer/Footer";

export const ShopPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const products = useSelector(selectProducts);
  const categories = useSelector(selectCategories);
  const totalResults = useSelector(selectProductTotalResults);

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState(null);
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");

  const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down("md"));

  useEffect(() => {
    dispatch(fetchAllCategoriesAsync());
  }, [dispatch]);

  useEffect(() => {
    const params = {
      pagination: { page, limit: ITEMS_PER_PAGE },
      sort,
      filters: { ...filters },
      search: searchQuery,
    };
    if (selectedCategory) params.filters.category = [selectedCategory];
    dispatch(fetchProductsAsync(params));
  }, [page, sort, filters, selectedCategory, searchQuery]);

  return (
    <Stack spacing={4}>
      <Navbar />

      {/* Promo Banner */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="w-full h-64 md:h-80 relative rounded-lg overflow-hidden shadow-lg"
      >
        <img
          src={farineBanner}
          alt="Promo Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30 flex flex-col justify-center items-center text-center text-white px-6">
          <Typography variant={isSmall ? "h4" : "h2"} fontWeight="bold">
            Offres Exclusives de la Semaine
          </Typography>
          <Typography className="mt-2" variant="body1">
            Profitez des promotions limitées sur nos produits phares
          </Typography>
          <Button
            variant="contained"
            className="mt-4 bg-green-600 hover:bg-green-700"
            onClick={() => navigate("/collection/exclusive")}
          >
            Découvrir
          </Button>
        </div>
      </motion.div>

      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={3}
        px={{ xs: 2, md: 6 }}
      >
        {/* Sidebar Categories */}
        <CategorySidebar
          categories={categories}
          selectedCategory={selectedCategory}
          onSelect={setSelectedCategory}
        />

        {/* Main Content */}
        <Stack flex={1} spacing={3}>
          {/* Search & Filters */}
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Rechercher un produit..."
            value={searchQuery}
            onChange={(e) => {
              setPage(1);
              setSearchQuery(e.target.value);
            }}
          />
          <FiltersBar
            sort={sort}
            setSort={setSort}
            filters={filters}
            setFilters={setFilters}
            onReset={() => {
              setSort(null);
              setFilters({});
              setSelectedCategory(null);
              setSearchQuery("");
            }}
          />

          {/* Exclusive Banner */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="relative w-full h-48 rounded-lg overflow-hidden shadow-lg"
          >
            <img
              src={bannerAmical}
              alt="Exclusive Products"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-black/10 flex flex-col justify-center px-6 text-white">
              <Typography variant={isSmall ? "h5" : "h3"} fontWeight="bold">
                Produits Exclusifs
              </Typography>
              <Button
                variant="contained"
                className="mt-2 bg-green-600 hover:bg-green-700"
                onClick={() => navigate("/collection/exclusive")}
              >
                Voir la sélection
              </Button>
            </div>
          </motion.div>

          {/* Categories Selection Buttons */}
          <Stack direction="row" spacing={2} flexWrap="wrap">
            {categories.map((category) => (
              <Button
                key={category._id}
                variant="outlined"
                className="bg-white hover:bg-green-50"
                onClick={() => navigate(`/collection/${category._id}`)}
              >
                Voir {category.name}
              </Button>
            ))}
          </Stack>

          {/* Product Grid */}
          <ProductGrid products={products} />

          {/* Pagination */}
          <PaginationControl
            totalResults={totalResults}
            page={page}
            setPage={setPage}
          />
        </Stack>
      </Stack>
      <Typography
        variant={isSmall ? "h4" : "h3"}
        fontWeight="bold"
        color="black"
        mb={1}
        textAlign="center"
      >
        Produits Populaires
      </Typography>

      {/* Popular / Featured Products Section */}
      <PopularProductsCarousel products={products} />

      {/* Newsletter / Signup */}
      <Stack
        spacing={2}
        className="mt-8 p-6 bg-green-50 rounded-xl shadow-lg"
        alignItems="center"
      >
        <Typography variant="h6" fontWeight="bold">
          Inscrivez-vous à notre newsletter
        </Typography>
        <Typography variant="body2" textAlign="center">
          Recevez les dernières promotions et nouveautés directement dans votre
          boîte mail
        </Typography>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          width="100%"
          maxWidth={400}
        >
          <TextField fullWidth placeholder="Votre email" variant="outlined" />
          <Button
            variant="contained"
            className="bg-green-600 hover:bg-green-700"
          >
            S'inscrire
          </Button>
        </Stack>
      </Stack>
      <Footer />
    </Stack>
  );
};
