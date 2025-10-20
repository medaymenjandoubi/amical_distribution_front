import React from "react";
import {
  Box,
  Grid,
  Typography,
  TextField,
  Button,
  Paper,
  FormControlLabel,
  Checkbox,
  MenuItem,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { useForm } from "react-hook-form";
import { axiosi } from "../../config/axios";
import { toast } from "react-toastify";
import logoamical from "../../assets/images/logoamical.png"
// Activités disponibles
const activityOptions = [
  "Distribution agroalimentaire",
  "Logistique et Livraison",
  "Conseils & accompagnement",
  "Réclamation sur une commande passée",
];

export const ContactForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down("sm"));

  const onSubmit = async (data) => {
    const formattedData = {
      ...data,
      rgpdConsent: data.rgpdConsent === true || data.rgpdConsent === "on",
    };

    try {
      const response = await axiosi.post("/messages/send", formattedData);
      if (response.status === 201) {
        toast.success("Message envoyé avec succès !");
        reset();
      }
    } catch (error) {
      toast.error("Erreur lors de l'envoi du message");
      console.error(error);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#006644",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 2,
      }}
    >
      <Paper
        elevation={3}
        sx={{
          p: isSmall ? 3 : 6,
          borderRadius: 2,
          maxWidth: 800,
          width: "100%",
          backgroundColor: "white",
          
        }}
        component="form"
        onSubmit={handleSubmit(onSubmit)}
      >
        <Typography variant="h5" fontWeight="bold" textAlign="center" gutterBottom>
          Contactez-nous
        </Typography>
        <Typography variant="body2" textAlign="center" color="textSecondary" mb={4}>
          Vous êtes un professionnel ? Complétez ce formulaire et notre équipe vous répondra dans les plus brefs délais.
        </Typography>

        <Grid container spacing={2}>
          {/* Nom de la société */}
          <Grid item xs={12}>
            <TextField
              label="Nom de la société"
              fullWidth
              {...register("companyName", { required: "Le nom de la société est requis" })}
              error={!!errors.companyName}
              helperText={errors.companyName?.message}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              label="Téléphone"
              fullWidth
              {...register("phone", { required: "Le téléphone est requis" })}
              error={!!errors.phone}
              helperText={errors.phone?.message}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              label="Email professionnel"
              type="email"
              fullWidth
              {...register("email", { required: "L'email est requis" })}
              error={!!errors.email}
              helperText={errors.email?.message}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              select
              label="Activité"
              fullWidth
              defaultValue=""
              {...register("activity", { required: "L'activité est requise" })}
              error={!!errors.activity}
              helperText={errors.activity?.message}
            >
              {activityOptions.map((option, index) => (
                <MenuItem key={index} value={option}>
                  {option}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid item xs={12}>
            <TextField
              label="Sujet"
              fullWidth
              {...register("subject", { required: "Le sujet est requis" })}
              error={!!errors.subject}
              helperText={errors.subject?.message}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              label="Description"
              fullWidth
              multiline
              rows={4}
              {...register("description", { required: "La description est requise" })}
              error={!!errors.description}
              helperText={errors.description?.message}
            />
          </Grid>

          <Grid item xs={12}>
            <FormControlLabel
              control={
                <Checkbox
                  {...register("rgpdConsent", {
                    required: "Vous devez accepter la politique de confidentialité",
                  })}
                />
              }
              label="J’accepte la politique de confidentialité (RGPD)"
            />
            {errors.rgpdConsent && (
              <Typography color="error" fontSize="0.8rem">
                {errors.rgpdConsent.message}
              </Typography>
            )}
          </Grid>
        </Grid>

        <Box mt={4}>
          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{ bgcolor: "#006644" }}
          >
            Envoyer le message
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};
