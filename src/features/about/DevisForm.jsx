import React from "react";
import {
  Stack,
  Typography,
  TextField,
  Button,
  useTheme,
  useMediaQuery,
  MenuItem,
  Select,
  FormControl,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { axiosi } from "../../config/axios";
import { toast } from "react-toastify";

export const DevisForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();
  const theme = useTheme();
  const is1100 = useMediaQuery(theme.breakpoints.down(1100));
  const is480 = useMediaQuery(theme.breakpoints.down(480));

  const onSubmit = async (data) => {
    try {
      const response = await axiosi.post("/devis/sendDevis", data);

      if (response.status === 201) {
        toast.success("Demande envoyée avec succès !");
        reset();
        navigate("/");
      }
    } catch (error) {
      console.error("Erreur lors de l'envoi :", error);
      toast.error("Échec de l'envoi de la demande");
    }
  };

  return (
    <Stack
      p={"0 16px"}
      justifyContent={"center"}
      alignItems={"center"}
      flexDirection={"row"}
      sx={{ background: "#f1f8f3", minHeight: "100vh" }}
    >
      <Stack
        width={is1100 ? "95%" : "60rem"}
        rowGap={4}
        mt={is480 ? 4 : 6}
        mb={6}
        p={4}
        sx={{
          background: "#e8f5e9",
          borderRadius: 3,
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        }}
        component={"form"}
        noValidate
        onSubmit={handleSubmit(onSubmit)}
      >
        <Stack rowGap={3}>
          <Stack flexDirection={"row"} gap={2}>
            <Stack flex={1}>
              <Typography variant="h6" fontWeight={600} gutterBottom color="#2e7d32">
                Prénom
              </Typography>
              <TextField {...register("name", { required: "Prénom requis" })} />
              {errors.name && <Typography color="error">{errors.name.message}</Typography>}
            </Stack>
            <Stack flex={1}>
              <Typography variant="h6" fontWeight={600} gutterBottom color="#2e7d32">
                Nom
              </Typography>
              <TextField {...register("lastName", { required: "Nom requis" })} />
              {errors.lastName && <Typography color="error">{errors.lastName.message}</Typography>}
            </Stack>
          </Stack>

          <Stack>
            <Typography variant="h6" fontWeight={600} gutterBottom color="#2e7d32">
              Email
            </Typography>
            <TextField {...register("email", { required: "Email requis" })} />
            {errors.email && <Typography color="error">{errors.email.message}</Typography>}
          </Stack>

          <FormControl fullWidth>
            <Typography variant="h6" fontWeight={600} gutterBottom color="#2e7d32">
              Service
            </Typography>
            <Select {...register("service")} defaultValue="">
              <MenuItem value="distribution">Distribution agroalimentaire</MenuItem>
              <MenuItem value="logistique">Logistique et Livraison</MenuItem>
              <MenuItem value="conseils">Conseils & accompagnement</MenuItem>
            </Select>
          </FormControl>

          <Stack>
            <Typography variant="h6" fontWeight={600} gutterBottom color="#2e7d32">
              Message
            </Typography>
            <TextField
              multiline
              rows={4}
              {...register("message", { required: "Message requis" })}
            />
            {errors.message && <Typography color="error">{errors.message.message}</Typography>}
          </Stack>
        </Stack>

        {/* Action Buttons */}
        <Stack flexDirection={"row"} justifyContent={"flex-end"} columnGap={is480 ? 1 : 2}>
          <Button
            size={is480 ? "medium" : "large"}
            variant="contained"
            sx={{ bgcolor: "#2e7d32", "&:hover": { bgcolor: "#1b5e20" } }}
            type="submit"
          >
            Envoyer
          </Button>
          <Button
            size={is480 ? "medium" : "large"}
            variant="outlined"
            color="error"
            component={Link}
            to={"/"}
          >
            Annuler
          </Button>
        </Stack>
      </Stack>
    </Stack>
  );
};
