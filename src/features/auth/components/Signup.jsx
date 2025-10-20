import {
  FormHelperText,
  Stack,
  TextField,
  Typography,
  Box,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { LoadingButton } from "@mui/lab";
import {
  selectLoggedInUser,
  signupAsync,
  selectSignupStatus,
  selectSignupError,
  clearSignupError,
  resetSignupStatus,
} from "../AuthSlice";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import amicalLogo from "../../../assets/images/logoamical.png";

export const Signup = () => {
  const dispatch = useDispatch();
  const status = useSelector(selectSignupStatus);
  const error = useSelector(selectSignupError);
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
    if (loggedInUser && !loggedInUser?.isVerified) {
      navigate("/verify-otp");
    } else if (loggedInUser) {
      navigate("/");
    }
  }, [loggedInUser]);

  useEffect(() => {
    if (error) toast.error(error.message);
  }, [error]);

  useEffect(() => {
    if (status === "fullfilled") {
      toast.success("Bienvenue ! Vérifiez votre e-mail !");
      reset();
    }
    return () => {
      dispatch(clearSignupError());
      dispatch(resetSignupStatus());
    };
  }, [status]);

  const handleSignup = (data) => {
    const cred = { ...data };
    delete cred.confirmPassword;
    dispatch(signupAsync(cred));
  };

  return (
    <Stack
      width={"100vw"}
      height={"100vh"}
      flexDirection={{ xs: "column", md: "row" }}
      sx={{ overflowY: "hidden" }}
    >
      {/* Left side: Logo */}
      {!is900 && (
        <Stack
          flex={1}
          justifyContent="center"
          alignItems="center"
          sx={{ bgcolor: "#e8f5e9" }}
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
          <Typography variant="subtitle1" color="GrayText" align="center">
            Créez votre compte
          </Typography>
        </Stack>

        <Stack
          mt={4}
          spacing={2}
          width={is480 ? "95vw" : "28rem"}
          component="form"
          noValidate
          onSubmit={handleSubmit(handleSignup)}
        >
          {/* Nom */}
          <motion.div whileHover={{ y: -3 }}>
            <TextField
              fullWidth
              {...register("name", { required: "Le nom est requis" })}
              placeholder="Nom"
              variant="outlined"
            />
            {errors.name && (
              <FormHelperText error>{errors.name.message}</FormHelperText>
            )}
          </motion.div>

          {/* Email */}
          <motion.div whileHover={{ y: -3 }}>
            <TextField
              fullWidth
              {...register("email", {
                required: "L'email est requis",
                pattern: {
                  value:
                    /[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/g,
                  message: "Entrez un email valide",
                },
              })}
              placeholder="Email"
              variant="outlined"
            />
            {errors.email && (
              <FormHelperText error>{errors.email.message}</FormHelperText>
            )}
          </motion.div>

          {/* Password */}
          <motion.div whileHover={{ y: -3 }}>
            <TextField
              type="password"
              fullWidth
              {...register("password", {
                required: "Le mot de passe est requis",
                pattern: {
                  value:
                    /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/gm,
                  message:
                    "Au moins 8 caractères, 1 majuscule, 1 minuscule et 1 chiffre",
                },
              })}
              placeholder="Mot de passe"
            />
            {errors.password && (
              <FormHelperText error>{errors.password.message}</FormHelperText>
            )}
          </motion.div>

          {/* Confirm Password */}
          <motion.div whileHover={{ y: -3 }}>
            <TextField
              type="password"
              fullWidth
              {...register("confirmPassword", {
                required: "La confirmation est requise",
                validate: (value, formValues) =>
                  value === formValues.password || "Les mots de passe ne correspondent pas",
              })}
              placeholder="Confirmer le mot de passe"
            />
            {errors.confirmPassword && (
              <FormHelperText error>{errors.confirmPassword.message}</FormHelperText>
            )}
          </motion.div>

          {/* Submit Button */}
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 1 }}>
            <LoadingButton
              sx={{
                height: "2.5rem",
                bgcolor: "#2e7d32",
                "&:hover": { bgcolor: "#1b5e20" },
              }}
              fullWidth
              loading={status === "pending"}
              type="submit"
              variant="contained"
            >
              S'inscrire
            </LoadingButton>
          </motion.div>

          {/* Links */}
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
                to={"/login"}
                component={Link}
              >
                Déjà membre ?{" "}
                <span style={{ color: "#2e7d32" }}>Connexion</span>
              </Typography>
            </motion.div>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
};
