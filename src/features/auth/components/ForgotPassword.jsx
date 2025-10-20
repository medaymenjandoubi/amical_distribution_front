import {
  FormHelperText,
  Stack,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import React, { useEffect } from "react";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import {
  clearForgotPasswordError,
  clearForgotPasswordSuccessMessage,
  forgotPasswordAsync,
  resetForgotPasswordStatus,
  selectForgotPasswordError,
  selectForgotPasswordStatus,
  selectForgotPasswordSuccessMessage,
} from "../AuthSlice";
import { LoadingButton } from "@mui/lab";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export const ForgotPassword = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const dispatch = useDispatch();
  const status = useSelector(selectForgotPasswordStatus);
  const error = useSelector(selectForgotPasswordError);
  const successMessage = useSelector(selectForgotPasswordSuccessMessage);
  const theme = useTheme();
  const is900 = useMediaQuery(theme.breakpoints.down(900));
  const is500 = useMediaQuery(theme.breakpoints.down(500));

  useEffect(() => {
    if (error) toast.error(error?.message);
    return () => {
      dispatch(clearForgotPasswordError());
    };
  }, [error]);

  useEffect(() => {
    if (status === "fullfilled") toast.success(successMessage?.message);
    return () => {
      dispatch(clearForgotPasswordSuccessMessage());
    };
  }, [status]);

  useEffect(() => {
    return () => {
      dispatch(resetForgotPasswordStatus());
    };
  }, []);

  const handleForgotPassword = async (data) => {
    dispatch(forgotPasswordAsync(data));
    reset();
  };

  return (
    <Stack
      width="100vw"
      height="100vh"
      flexDirection={{ xs: "column", md: "row" }}
      sx={{ overflowY: "hidden" }}
    >
      {/* Left side: HUGE 3D Point d'exclamation */}
      {!is900 && (
        <Stack
          flex={1}
          justifyContent="center"
          alignItems="center"
          sx={{ bgcolor: "#e8f5e9" }}
        >
          <motion.div
            initial={{ rotateY: 0, rotateX: 0, scale: 0 }}
            animate={{
              rotateY: 360,
              rotateX: 20,
              scale: [0.9, 1.1, 0.95, 1],
            }}
            transition={{
              repeat: Infinity,
              duration: 3,
              ease: "easeInOut",
            }}
            style={{
              fontSize: "20rem",
              fontWeight: "bold",
              color: "#2e7d32",
              textShadow:
                "8px 8px 15px rgba(0,0,0,0.3), 4px 4px 10px rgba(0,0,0,0.2)",
              lineHeight: 1,
            }}
          >
            !
          </motion.div>
        </Stack>
      )}

      {/* Right side: Form */}
      <Stack
        flex={1}
        justifyContent="center"
        alignItems="center"
        sx={{ px: 4, py: 6, bgcolor: "#f1f8f3" }}
      >
        <Stack spacing={1} alignItems="center">
          <Typography
            variant="h3"
            fontWeight={700}
            color="#2e7d32"
            align="center"
          >
            Mot de passe oublié
          </Typography>
          <Typography variant="subtitle1" color="GrayText" align="center">
            Entrez votre email pour recevoir un lien de réinitialisation
          </Typography>
        </Stack>

        <Stack
          mt={4}
          spacing={2}
          width={is500 ? "95vw" : "28rem"}
          component="form"
          noValidate
          onSubmit={handleSubmit(handleForgotPassword)}
        >
          {status !== "fullfilled" && (
            <motion.div whileHover={{ y: -3 }}>
              <TextField
                fullWidth
                {...register("email", {
                  required: "Veuillez entrer un email",
                  pattern: {
                    value:
                      /[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/g,
                    message: "Veuillez entrer un email valide",
                  },
                })}
                placeholder="Email"
                variant="outlined"
              />
              {errors.email && (
                <FormHelperText sx={{ mt: 1 }} error>
                  {errors.email.message}
                </FormHelperText>
              )}
            </motion.div>
          )}

          {status !== "fullfilled" && (
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 1 }}>
              <LoadingButton
                fullWidth
                sx={{
                  height: "2.5rem",
                  bgcolor: "#2e7d32",
                  "&:hover": { bgcolor: "#1b5e20" },
                }}
                loading={status === "pending"}
                type="submit"
                variant="contained"
              >
                Envoyer le lien
              </LoadingButton>
            </motion.div>
          )}

          {status === "fullfilled" && (
            <Typography color="success.main" align="center">
              {successMessage?.message}
            </Typography>
          )}

          {/* Retour à la connexion */}
          <motion.div whileHover={{ x: 2 }} whileTap={{ scale: 1.05 }}>
            <Typography
              sx={{
                textDecoration: "none",
                color: "text.primary",
                width: "fit-content",
                mt: 2,
              }}
              to={"/login"}
              variant="body2"
              component={Link}
            >
              Retour à la{" "}
              <span style={{ color: "#2e7d32" }}>connexion</span>
            </Typography>
          </motion.div>
        </Stack>
      </Stack>
    </Stack>
  );
};
