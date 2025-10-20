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
  clearResetPasswordError,
  clearResetPasswordSuccessMessage,
  resetPasswordAsync,
  resetResetPasswordStatus,
  selectResetPasswordError,
  selectResetPasswordStatus,
  selectResetPasswordSuccessMessage,
} from "../AuthSlice";
import { LoadingButton } from "@mui/lab";
import { useNavigate, useParams } from "react-router-dom";
import { MotionConfig, motion } from "framer-motion";

export const ResetPassword = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const dispatch = useDispatch();
  const status = useSelector(selectResetPasswordStatus);
  const error = useSelector(selectResetPasswordError);
  const successMessage = useSelector(selectResetPasswordSuccessMessage);
  const { userId, passwordResetToken } = useParams();
  const navigate = useNavigate();
  const theme = useTheme();
  const is500 = useMediaQuery(theme.breakpoints.down(500));

  useEffect(() => {
    if (error) toast.error(error.message);
    return () => dispatch(clearResetPasswordError());
  }, [error]);

  useEffect(() => {
    if (status === "fullfilled") {
      toast.success(successMessage?.message);
      navigate("/login");
    }
    return () => dispatch(clearResetPasswordSuccessMessage());
  }, [status]);

  useEffect(() => {
    return () => dispatch(resetResetPasswordStatus());
  }, []);

  const handleResetPassword = (data) => {
    const cred = { ...data, userId, token: passwordResetToken };
    delete cred.confirmPassword;
    dispatch(resetPasswordAsync(cred));
    reset();
  };

  return (
    <Stack
      width="100vw"
      height="100vh"
      justifyContent="center"
      alignItems="center"
      sx={{ bgcolor: "#f1f8f3", px: 2 }}
    >
      <Stack
        width={is500 ? "95vw" : "28rem"}
        p={4}
        spacing={3}
        sx={{
          bgcolor: "#e8f5e9",
          borderRadius: 3,
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        }}
      >
        <Stack spacing={1} alignItems="center">
          <Typography variant="h4" fontWeight={700} color="#2e7d32">
            Réinitialiser le mot de passe
          </Typography>
          <Typography color="GrayText" variant="body2" align="center">
            Entrez et confirmez votre nouveau mot de passe
          </Typography>
        </Stack>

        <form onSubmit={handleSubmit(handleResetPassword)}>
          <Stack spacing={2}>
            <MotionConfig whileHover={{ y: -2 }}>
              <motion.div>
                <TextField
                  type="password"
                  fullWidth
                  {...register("password", {
                    required: "Veuillez entrer un mot de passe",
                    pattern: {
                      value:
                        /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/gm,
                      message:
                        "Au moins 8 caractères, 1 majuscule, 1 minuscule, 1 chiffre. Caractères spéciaux autorisés.",
                    },
                  })}
                  placeholder="Nouveau mot de passe"
                />
                {errors.password && (
                  <FormHelperText sx={{ mt: 1 }} error>
                    {errors.password.message}
                  </FormHelperText>
                )}
              </motion.div>

              <motion.div>
                <TextField
                  type="password"
                  fullWidth
                  {...register("confirmPassword", {
                    required: "Veuillez confirmer le mot de passe",
                    validate: (value, formValues) =>
                      value === formValues.password ||
                      "Les mots de passe ne correspondent pas",
                  })}
                  placeholder="Confirmer le nouveau mot de passe"
                />
                {errors.confirmPassword && (
                  <FormHelperText sx={{ mt: 1 }} error>
                    {errors.confirmPassword.message}
                  </FormHelperText>
                )}
              </motion.div>
            </MotionConfig>

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 1 }}>
              <LoadingButton
                fullWidth
                loading={status === "pending"}
                type="submit"
                variant="contained"
                sx={{
                  bgcolor: "#2e7d32",
                  "&:hover": { bgcolor: "#1b5e20" },
                  height: "2.5rem",
                }}
              >
                Réinitialiser le mot de passe
              </LoadingButton>
            </motion.div>
          </Stack>
        </form>
      </Stack>
    </Stack>
  );
};
