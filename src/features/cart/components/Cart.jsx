import React, { useEffect } from "react";
import { CartItem } from "./CartItem";
import {
  Button,
  Chip,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
  Paper,
} from "@mui/material";
import {
  resetCartItemRemoveStatus,
  selectCartItemRemoveStatus,
  selectCartItems,
} from "../CartSlice";
import { Link, useNavigate } from "react-router-dom";
import { SHIPPING, TAXES } from "../../../constants";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { Footer } from "../../footer/Footer";

export const Cart = ({ checkout }) => {
  const TVA = 5.5; // 5.5% VAT
  const items = useSelector(selectCartItems);
  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotalHT = items.reduce(
    (acc, item) => acc + item?.product?.price * item.quantity,
    0
  );
  const subtotalTTC = subtotalHT * (1 + TVA / 100);
  const totalTTC = subtotalTTC + SHIPPING + TAXES;

  const navigate = useNavigate();
  const theme = useTheme();
  const is900 = useMediaQuery(theme.breakpoints.down(900));

  const cartItemRemoveStatus = useSelector(selectCartItemRemoveStatus);
  const dispatch = useDispatch();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  useEffect(() => {
    if (cartItemRemoveStatus === "fulfilled") toast.success("Produit retiré du panier");
    else if (cartItemRemoveStatus === "rejected") toast.error("Erreur lors du retrait !");
  }, [cartItemRemoveStatus]);

  useEffect(() => {
    return () => {
      dispatch(resetCartItemRemoveStatus());
    };
  }, []);

  return (
    <Stack justifyContent="flex-start" alignItems="center" mb="5rem" sx={{ background: "#f1f8f3", minHeight: "100vh", pt: 4 }}>
      <Paper
        elevation={3}
        sx={{
          width: is900 ? "95%" : "50rem",
          p: 4,
          borderRadius: 3,
          backgroundColor: "#e8f5e9",
        }}
      >
        {/* Cart items */}
        <Stack rowGap={2}>
          {items.map((item) => (
            <CartItem
              key={item._id}
              id={item._id}
              title={item.product?.title}
              brand={item.product?.brand?.name || ""}
              category={item.product?.category?.name || ""}
              price={item.product?.price}
              quantity={item?.quantity}
              thumbnail={item?.product?.thumbnail?.Location || ""}
              stockQuantity={item?.product?.stockQuantity || 0}
              productId={item?.product?._id}
            />
          ))}
        </Stack>

        {/* Totals */}
        <Stack flexDirection="row" justifyContent="space-between" alignItems="center" mt={4}>
          {checkout ? (
            <Stack rowGap={2} width="100%">
              <Stack flexDirection="row" justifyContent="space-between">
                <Typography>Sous-total (TTC)</Typography>
                <Typography>€{subtotalTTC.toFixed(2)}</Typography>
              </Stack>
              <Stack flexDirection="row" justifyContent="space-between">
                <Typography>Frais de livraison</Typography>
                <Typography>€{SHIPPING.toFixed(2)}</Typography>
              </Stack>
              <Stack flexDirection="row" justifyContent="space-between">
                <Typography>Taxes</Typography>
                <Typography>€{TAXES.toFixed(2)}</Typography>
              </Stack>
              <hr />
              <Stack flexDirection="row" justifyContent="space-between">
                <Typography fontWeight={600} color="#2e7d32">Total</Typography>
                <Typography fontWeight={600} color="#2e7d32">€{totalTTC.toFixed(2)}</Typography>
              </Stack>
            </Stack>
          ) : (
            <>
              <Stack>
                <Typography variant="h6" fontWeight={500} color="#2e7d32">
                  Sous-total (TTC)
                </Typography>
                <Typography>
                  Nombre d'articles : {totalItems}
                </Typography>
                <Typography variant="body2" color="GrayText">
                  Les frais de livraison et les taxes seront calculés lors du paiement.
                </Typography>
              </Stack>
              <Stack>
                <Typography variant="h6" fontWeight={500} color="#2e7d32">
                  €{subtotalTTC.toFixed(2)}
                </Typography>
              </Stack>
            </>
          )}
        </Stack>

        {/* Checkout / continue shopping */}
        {!checkout && (
          <Stack rowGap="1rem" mt={4}>
            <Button
              variant="contained"
              component={Link}
              to="/checkout"
              sx={{ bgcolor: "#2e7d32", "&:hover": { bgcolor: "#1b5e20" } }}
            >
              Passer à la caisse
            </Button>
            <motion.div style={{ alignSelf: "center" }} whileHover={{ y: 2 }}>
              <Chip
                sx={{ cursor: "pointer", borderRadius: "8px", borderColor: "#2e7d32", color: "#2e7d32" }}
                component={Link}
                to="/boutique"
                label="ou continuer vos achats"
                variant="outlined"
              />
            </motion.div>
          </Stack>
        )}
      </Paper>
      <Footer/>
    </Stack>
  );
};
