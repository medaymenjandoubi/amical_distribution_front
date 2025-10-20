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
import { useDispatch, useSelector } from "react-redux";
import {
  clearOtpVerificationError,
  clearResendOtpError,
  clearResendOtpSuccessMessage,
  resendOtpAsync,
  resetOtpVerificationStatus,
  resetResendOtpStatus,
  selectLoggedInUser,
  selectOtpVerificationError,
  selectOtpVerificationStatus,
  selectResendOtpError,
  selectResendOtpStatus,
  selectResendOtpSuccessMessage,
  verifyOtpAsync,
} from "../AuthSlice";
import { LoadingButton } from "@mui/lab";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

export const OtpVerfication = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const dispatch = useDispatch();
  const loggedInUser = useSelector(selectLoggedInUser);
  const navigate = useNavigate();
  const resendOtpStatus = useSelector(selectResendOtpStatus);
  const resendOtpError = useSelector(selectResendOtpError);
  const resendOtpSuccessMessage = useSelector(selectResendOtpSuccessMessage);
  const otpVerificationStatus = useSelector(selectOtpVerificationStatus);
  const otpVerificationError = useSelector(selectOtpVerificationError);
  const theme = useTheme();
  const is500 = useMediaQuery(theme.breakpoints.down(500));

  // Redirection si utilisateur non connecté ou déjà vérifié
  useEffect(() => {
    if (!loggedInUser) navigate("/login");
    else if (loggedInUser && loggedInUser?.isVerified) navigate("/");
  }, [loggedInUser]);

  const handleSendOtp = () => {
    dispatch(resendOtpAsync({ user: loggedInUser?._id }));
  };

  const handleVerifyOtp = (data) => {
    dispatch(verifyOtpAsync({ ...data, userId: loggedInUser?._id }));
  };

  // Gestion des erreurs et messages
  useEffect(() => {
    if (resendOtpError) toast.error(resendOtpError.message);
    return () => dispatch(clearResendOtpError());
  }, [resendOtpError]);

  useEffect(() => {
    if (resendOtpSuccessMessage) toast.success(resendOtpSuccessMessage.message);
    return () => dispatch(clearResendOtpSuccessMessage());
  }, [resendOtpSuccessMessage]);

  useEffect(() => {
    if (otpVerificationError) toast.error(otpVerificationError.message);
    return () => dispatch(clearOtpVerificationError());
  }, [otpVerificationError]);

  useEffect(() => {
    if (otpVerificationStatus === "fullfilled") {
      toast.success("E-mail vérifié ! Bienvenue chez Amical Distribution !");
      dispatch(resetResendOtpStatus());
    }
    return () => dispatch(resetOtpVerificationStatus());
  }, [otpVerificationStatus]);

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
        <Typography
          variant="h4"
          fontWeight={700}
          color="#2e7d32"
          align="center"
        >
          Vérifiez votre e-mail
        </Typography>
        {resendOtpStatus === "fullfilled" ? (
          <form onSubmit={handleSubmit(handleVerifyOtp)}>
            <Stack spacing={2}>
              <Typography color="GrayText" fontSize={14}>
                Entrez le code OTP à 4 chiffres envoyé à
              </Typography>
              <Typography fontWeight={600} color="GrayText">
                {loggedInUser?.email}
              </Typography>
              <TextField
                {...register("otp", {
                  required: "Le code OTP est requis",
                  minLength: {
                    value: 4,
                    message: "Veuillez entrer un code OTP de 4 chiffres",
                  },
                })}
                fullWidth
                type="number"
              />
              {errors?.otp && (
                <FormHelperText sx={{ color: "red" }}>
                  {errors.otp.message}
                </FormHelperText>
              )}
              <LoadingButton
                fullWidth
                loading={otpVerificationStatus === "pending"}
                type="submit"
                variant="contained"
                sx={{
                  bgcolor: "#2e7d32",
                  "&:hover": { bgcolor: "#1b5e20" },
                  height: "2.5rem",
                }}
              >
                Vérifier
              </LoadingButton>
            </Stack>
          </form>
        ) : (
          <Stack spacing={2}>
            <Typography color="GrayText" fontSize={14}>
              Nous allons vous envoyer un code OTP à
            </Typography>
            <Typography fontWeight={600} color="GrayText">
              {loggedInUser?.email}
            </Typography>
            <LoadingButton
              fullWidth
              loading={resendOtpStatus === "pending"}
              onClick={handleSendOtp}
              variant="contained"
              sx={{
                bgcolor: "#2e7d32",
                "&:hover": { bgcolor: "#1b5e20" },
                height: "2.5rem",
              }}
            >
              Recevoir le code OTP
            </LoadingButton>
          </Stack>
        )}
      </Stack>
    </Stack>
  );
};
