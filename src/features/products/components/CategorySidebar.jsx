import { Stack, Typography, Card, CardMedia, CardContent, IconButton, Collapse } from "@mui/material";
import { ExpandMore, ExpandLess } from "@mui/icons-material";
import React, { useState } from "react";

export const CategorySidebar = ({ categories, selectedCategory, onSelect }) => {
  const [open, setOpen] = useState(true);

  return (
    <Stack
      width={{ xs: "100%", md: "20rem" }}
      sx={{ borderRight: "1px solid #eee", p: 2 }}
      spacing={2}
    >
      {/* Toggle Header */}
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{ cursor: "pointer" }}
        onClick={() => setOpen(!open)}
      >
        <Typography variant="h5" fontWeight="bold">
          Catégories
        </Typography>
        {open ? <ExpandLess /> : <ExpandMore />}
      </Stack>

      {/* Collapsible Categories List */}
      <Collapse in={open}>
        <Stack spacing={1}>
          {/* Bouton pour toutes les catégories */}
          <Card
            sx={{
              cursor: "pointer",
              borderRadius: "16px",
              border: selectedCategory === null ? "2px solid #4caf50" : "1px solid #ddd",
            }}
            onClick={() => onSelect(null)}
          >
            <CardContent>
              <Typography fontWeight="bold">Toutes les catégories</Typography>
            </CardContent>
          </Card>

          {categories.map((cat) => (
            <Card
              key={cat._id}
              sx={{
                display: "flex",
                alignItems: "center",
                border: selectedCategory === cat._id ? "2px solid #4caf50" : "1px solid #ddd",
                borderRadius: "16px",
                cursor: "pointer",
                "&:hover": { boxShadow: 3 },
              }}
              onClick={() => onSelect(cat._id)}
            >
              <CardMedia
                component="img"
                sx={{ width: 60, height: 60, objectFit: "cover", borderRadius: 1, m: 1 }}
                image={cat.thumbnail?.Location || "/placeholder.png"}
                alt={cat.name}
              />
              <CardContent sx={{ flex: 1 }}>
                <Typography fontWeight="bold">{cat.name}</Typography>
                {cat.discountPercentage > 0 && (
                  <Typography color="error" fontSize="0.75rem">
                    Jusqu’à -{cat.discountPercentage}%
                  </Typography>
                )}
              </CardContent>
            </Card>
          ))}
        </Stack>
      </Collapse>
    </Stack>
  );
};
