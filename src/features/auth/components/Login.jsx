import {
  Box,
  FormHelperText,
  Stack,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { LoadingButton } from "@mui/lab";
import {
  selectLoggedInUser,
  loginAsync,
  selectLoginStatus,
  selectLoginError,
  clearLoginError,
  resetLoginStatus,
} from "../AuthSlice";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import amicalLogo from "../../../assets/images/logoamical.png";

export const Login = () => {
  const dispatch = useDispatch();
  const status = useSelector(selectLoginStatus);
  const error = useSelector(selectLoginError);
  const loggedInUser = useSelector(selectLoggedInUser);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();
  const theme = useTheme();
  const is900 = useMediaQuery(theme.breakpoints.down(900));
  const is480 = useMediaQuery(theme.breakpoints.down(480));

  useEffect(() => {
    if (loggedInUser && loggedInUser?.isVerified) {
      navigate("/");
    } else if (loggedInUser && !loggedInUser?.isVerified) {
      navigate("/verify-otp");
    }
  }, [loggedInUser]);

  useEffect(() => {
    if (error) toast.error(error.message);
  }, [error]);

  useEffect(() => {
    if (status === "fullfilled" && loggedInUser?.isVerified === true) {
      toast.success("Connexion réussie");
      reset();
    }
    return () => {
      dispatch(clearLoginError());
      dispatch(resetLoginStatus());
    };
  }, [status]);

  const handleLogin = (data) => {
    const cred = { ...data };
    delete cred.confirmPassword;
    dispatch(loginAsync(cred));
  };

  return (
    <Stack
      width={"100vw"}
      height={"100vh"}
      flexDirection={{ xs: "column", md: "row" }}
      sx={{ overflowY: "hidden" }}
    >
      {/* Left side: Logo / Branding */}
      {!is900 && (
        <Stack
          flex={1}
          justifyContent="center"
          alignItems="center"
          sx={{
            bgcolor: "#e8f5e9",
            display: "flex",
          }}
        >
          <motion.img
            src={amicalLogo}
            alt="AMICAL DISTRIBUTION"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 120 }}
            style={{ width: "60%", maxWidth: 300 }}
          />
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
            AMICAL DISTRIBUTION
          </Typography>
          <Typography
            variant="subtitle1"
            color="GrayText"
            align="center"
          >
            Connectez-vous pour accéder à votre compte
          </Typography>
        </Stack>

        <Stack
          mt={4}
          spacing={2}
          width={is480 ? "95vw" : "28rem"}
          component="form"
          noValidate
          onSubmit={handleSubmit(handleLogin)}
        >
          <motion.div whileHover={{ y: -3 }}>
            <TextField
              fullWidth
              {...register("email", {
                required: "L'email est requis",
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

          <motion.div whileHover={{ y: -3 }}>
            <TextField
              type="password"
              fullWidth
              {...register("password", {
                required: "Le mot de passe est requis",
              })}
              placeholder="Mot de passe"
              variant="outlined"
            />
            {errors.password && (
              <FormHelperText sx={{ mt: 1 }} error>
                {errors.password.message}
              </FormHelperText>
            )}
          </motion.div>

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
              Se connecter
            </LoadingButton>
          </motion.div>

          <Stack
            flexDirection={"row"}
            justifyContent={"space-between"}
            alignItems={"center"}
            flexWrap={"wrap-reverse"}
          >
            <motion.div whileHover={{ x: 2 }} whileTap={{ scale: 1.05 }}>
              <Typography
                mr={"1.5rem"}
                sx={{ textDecoration: "none", color: "text.primary" }}
                to={"/forgot-password"}
                component={Link}
              >
                Mot de passe oublié ?
              </Typography>
            </motion.div>

            <motion.div whileHover={{ x: 2 }} whileTap={{ scale: 1.05 }}>
              <Typography
                sx={{ textDecoration: "none", color: "text.primary" }}
                to={"/signup"}
                component={Link}
              >
                Vous n'avez pas de compte ?{" "}
                <span style={{ color: "#2e7d32" }}>S'inscrire</span>
              </Typography>
            </motion.div>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
};
