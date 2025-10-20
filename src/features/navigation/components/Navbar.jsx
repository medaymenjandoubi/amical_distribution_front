import * as React from "react";
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Menu,
  MenuItem,
  Avatar,
  Button,
  Box,
  useTheme,
  useMediaQuery,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Divider,
  Stack,
  Badge,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import TuneIcon from "@mui/icons-material/Tune";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { selectUserInfo } from "../../user/UserSlice";
import { selectLoggedInUser } from "../../auth/AuthSlice";
import { selectCartItems } from "../../cart/CartSlice";
import { selectWishlistItems } from "../../wishlist/WishlistSlice";
import {
  selectProductIsFilterOpen,
  toggleFilters,
} from "../../products/ProductSlice";
import amicalLogo from "../../../assets/images/logoamical.png";

const navItems = [
  { label: "Boutique", path: "/boutique" },
  { label: "Services", path: "/services" },
  { label: "Demander un devis", path: "/demanderDevis" },
];

export const Navbar = ({ isProductList = false }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const userInfo = useSelector(selectUserInfo);
  const loggedInUser = useSelector(selectLoggedInUser);
  const cartItems = useSelector(selectCartItems);
  const wishlistItems = useSelector(selectWishlistItems);
  const isProductFilterOpen = useSelector(selectProductIsFilterOpen);

  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const handleOpenUserMenu = (event) => setAnchorElUser(event.currentTarget);
  const handleCloseUserMenu = () => setAnchorElUser(null);
  const toggleDrawer = () => setMobileOpen((prev) => !prev);
  const handleToggleFilters = () => dispatch(toggleFilters());

  const settings = [
    { name: "Accueil", to: "/" },
    {
      name: loggedInUser?.isAdmin ? "Profil" : "Mon profil",
      to: loggedInUser?.isAdmin ? "/admin/profile" : "/profile",
    },
    {
      name: loggedInUser?.isAdmin ? "Commandes" : "Mes commandes",
      to: loggedInUser?.isAdmin ? "/admin/orders" : "/orders",
    },
    { name: "Se déconnecter", to: "/logout" },
  ];

  const drawer = (
    <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer}>
      <List>
        {navItems.map(({ label, path }) => (
          <ListItemButton key={label} component={Link} to={path}>
            <ListItemText primary={label} />
          </ListItemButton>
        ))}
      </List>
      <Divider />
      <List>
        {!loggedInUser?.isAdmin && (
          <>
            <ListItemButton onClick={() => navigate("/cart")}>
              <ListItemText primary={`Panier (${cartItems?.length || 0})`} />
            </ListItemButton>
            <ListItemButton component={Link} to="/wishlist">
              <ListItemText primary={`Wishlist (${wishlistItems?.length || 0})`} />
            </ListItemButton>
          </>
        )}
        {loggedInUser
          ? <>
              {settings.map(
                (setting) =>
                  !(setting.name === "Se déconnecter" && !loggedInUser) && (
                    <ListItemButton key={setting.name} component={Link} to={setting.to}>
                      <ListItemText primary={setting.name} />
                    </ListItemButton>
                  )
              )}
              {loggedInUser?.isAdmin && (
                <ListItemButton component={Link} to="/admin/add-product">
                  <ListItemText primary="Ajouter un produit" />
                </ListItemButton>
              )}
            </>
          : (
            <ListItemButton component={Link} to="/login">
              <ListItemText primary="Connexion" />
            </ListItemButton>
          )
        }
      </List>
    </Box>
  );

  return (
    <AppBar
      position="sticky"
      sx={{
        bgcolor: "green.900",
        py: 1,
      }}
    >
      <Toolbar sx={{ px: { xs: 2, md: 6 }, justifyContent: "space-between" }}>
        {/* Logo + Title */}
        <Box
          component={Link}
          to="/"
          sx={{
            display: "flex",
            alignItems: "center",
            textDecoration: "none",
          }}
        >
          <Box
            component="img"
            src={amicalLogo}
            alt="Logo"
            sx={{ width: 40, height: 40, mr: 1 }}
          />
          <Typography
            variant="h6"
            noWrap
            sx={{
              fontWeight: 700,
              letterSpacing: ".3rem",
              color: "limegreen",
              ml: 1,
            }}
          >
            AMICAL DISTRIBUTION
          </Typography>
        </Box>

        {/* Desktop Nav Items */}
        {!isMobile && (
          <Stack direction="row" spacing={3} alignItems="center">
            {navItems.map(({ label, path }) => (
              <Button
                key={label}
                component={Link}
                to={path}
                sx={{
                  color: "white",
                  fontWeight: "600",
                  fontSize: "1rem",
                  textTransform: "none",
                  "&:hover": { color: "lightgreen" },
                }}
              >
                {label}
              </Button>
            ))}

            {/* Cart & Wishlist */}
            {!loggedInUser?.isAdmin && (
              <>
                <Badge badgeContent={cartItems?.length || 0} color="error">
                  <IconButton onClick={() => navigate("/cart")}>
                    <ShoppingCartOutlinedIcon sx={{ color: "limegreen" }} />
                  </IconButton>
                </Badge>
                <Badge badgeContent={wishlistItems?.length || 0} color="error">
                  <IconButton component={Link} to="/wishlist">
                    <FavoriteBorderIcon sx={{ color: "limegreen" }} />
                  </IconButton>
                </Badge>
              </>
            )}
          </Stack>
        )}

        {/* User Actions & Mobile Hamburger */}
        <Box sx={{ display: "flex", alignItems: "center" }}>
          {loggedInUser ? (
            <>
              <Typography sx={{ mr: 1, color: "limegreen", fontWeight: 600, display: { xs: "none", md: "block" } }}>
                Bonjour {userInfo?.name?.split(" ")[0]}
              </Typography>
              <IconButton
                onClick={handleOpenUserMenu}
                sx={{ p: 0, borderRadius: "50%", border: "2px solid limegreen" }}
              >
                <Avatar
                  alt={userInfo?.name || ""}
                  src={userInfo?.avatar || ""}
                  sx={{ width: 36, height: 36 }}
                />
              </IconButton>
              <Menu
                anchorEl={anchorElUser}
                open={Boolean(anchorElUser)}
                onClose={handleCloseUserMenu}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                transformOrigin={{ vertical: "top", horizontal: "right" }}
              >
                {loggedInUser?.isAdmin && (
                  <MenuItem component={Link} to="/admin/add-product" onClick={handleCloseUserMenu}>
                    Ajouter un produit
                  </MenuItem>
                )}
                {settings.map((setting) => (
                  <MenuItem
                    key={setting.name}
                    component={Link}
                    to={setting.to}
                    onClick={handleCloseUserMenu}
                  >
                    {setting.name}
                  </MenuItem>
                ))}
              </Menu>
            </>
          ) : (
            <Button
              variant="outlined"
              onClick={() => navigate("/login")}
              sx={{
                color: "limegreen",
                borderColor: "limegreen",
                fontWeight: "600",
                textTransform: "none",
                "&:hover": { backgroundColor: "limegreen", color: "green.900", borderColor: "limegreen" },
              }}
            >
              Connexion
            </Button>
          )}

          {isMobile && (
            <IconButton edge="end" color="inherit" aria-label="menu" onClick={toggleDrawer} sx={{ ml: 2 }}>
              <MenuIcon />
            </IconButton>
          )}
        </Box>
      </Toolbar>

      <Drawer anchor="right" open={mobileOpen} onClose={toggleDrawer}>
        {drawer}
      </Drawer>
    </AppBar>
  );
};
