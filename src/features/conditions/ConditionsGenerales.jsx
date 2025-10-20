import React from "react";
import {
  Container,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Box,
  Stack,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { motion } from "framer-motion";
import DescriptionIcon from "@mui/icons-material/Description";
import GavelIcon from "@mui/icons-material/Gavel";

// --- Tous les articles CGV ---
const CGV_ARTICLES = [
  {
    title: "Article 1 – Objet",
    content: `Les présentes Conditions Générales de Vente (CGV) ont pour objet de définir les modalités contractuelles entre la société AMICAL DISTRIBUTION et ses clients dans le cadre des activités suivantes :

- Achat, vente et distribution de produits agroalimentaires
- Commerce de gros interentreprises alimentaires ou spécialisés
- Activités d’import-export de produits divers

L’acceptation sans réserve des présentes CGV est obligatoire pour toute commande et vaut adhésion complète du client aux conditions énoncées.`,
  },
  {
    title: "Article 2 – Commande",
    content: `Les commandes doivent être adressées par téléphone, e-mail ou tout support écrit ou électronique agréé par AMICAL DISTRIBUTION. Le client s’engage à fournir toutes les informations nécessaires (produits, quantités, lieu de livraison, références, etc.).

Les commandes sont traitées dans la limite des stocks disponibles et ne sont considérées comme valides qu’après confirmation écrite ou validation formelle de notre part.`,
  },
  {
    title: "Article 3 – Tarifs et Paiement",
    content: `Les prix sont exprimés en euros, TTC pour les particuliers, HT pour les professionnels, et peuvent être modifiés à tout moment sans préavis.

Les produits sont facturés sur la base du tarif en vigueur au jour de la commande.

Le paiement peut s’effectuer par virement, carte bancaire, espèces ou lien de paiement sécurisé transmis par e-mail ou SMS. Aucun escompte ne sera accordé sauf stipulation contraire expressément convenue par écrit.`,
  },
  {
    title: "Article 4 – Livraison et Rétractation",
    content: `4.1 Livraison

Les délais de livraison sont donnés à titre indicatif. AMICAL DISTRIBUTION s’engage à respecter les délais mais ne pourra être tenu responsable en cas de retard dû à un cas de force majeure ou à un événement indépendant de sa volonté.

4.2 Rétractation

Conformément à la législation, le droit de rétractation ne s’applique pas aux produits personnalisés ou périssables.`,
  },
  {
    title: "Article 5 – Garanties",
    content: `AMICAL DISTRIBUTION garantit la conformité des produits livrés aux spécifications annoncées.

Toute réclamation pour non-conformité doit être faite dans les 48 heures suivant la réception des marchandises.

Les produits détériorés pendant le transport sont à signaler auprès du transporteur et d’AMICAL DISTRIBUTION immédiatement.`,
  },
  {
    title: "Article 6 – Responsabilité",
    content: `AMICAL DISTRIBUTION ne pourra être tenue responsable des dommages indirects résultant de l’utilisation ou de l’impossibilité d’utiliser ses produits.

La responsabilité de AMICAL DISTRIBUTION est limitée au montant de la commande concernée.`,
  },
  {
    title: "Article 7 – Force majeure",
    content: `Les obligations de AMICAL DISTRIBUTION seront suspendues en cas de force majeure, incluant mais non limité à : grèves, catastrophes naturelles, restrictions légales, et autres événements hors du contrôle raisonnable.`,
  },
  {
    title: "Article 8 – Droit applicable et juridiction compétente",
    content: `Les présentes CGV sont régies par le droit français.

Tout litige relatif à leur interprétation ou exécution sera soumis aux tribunaux compétents de la juridiction de Créteil.`,
  },
  {
    title: "Article 9 – Protection des données personnelles",
    content: `Conformément au RGPD (UE 2016/679) et à la loi Informatique et Libertés, les données clients collectées sont utilisées uniquement pour la gestion des commandes. Le client peut exercer ses droits d’accès, rectification, suppression ou opposition à l’adresse suivante : contact@amicaldistribution.fr.`,
  },
  {
    title: "Article 10 – Réclamations",
    content: `Toute réclamation doit être transmise par écrit dans un délai de 7 jours après la livraison, à l’adresse suivante :

AMICAL DISTRIBUTION
420 Clos de la Courtine
93160 Noisy-le-Grand
Email : contact@amicaldistribution.fr`,
  },
  {
    title: "Article 11 – Droit applicable et juridiction compétente",
    content: `Les présentes CGV sont soumises au droit français.
En cas de litige, les parties s’engagent à rechercher une solution amiable.
À défaut, le tribunal compétent sera celui du ressort du siège social de AMICAL DISTRIBUTION, soit le Tribunal de Commerce de Bobigny.`,
  },
];

// --- Tous les articles CGU ---
const CGU_ARTICLES = [
  {
    title: "Article 1 – Objet",
    content: `Les présentes Conditions Générales d’Utilisation (CGU) définissent les modalités d’accès et d’utilisation du site internet (à compléter l’URL) (ci-après « le Site »), édité par AMICAL DISTRIBUTION, SASU au capital de 2 000 €, immatriculée au RCS de Bobigny sous le numéro 878 641 307, dont le siège social est situé 420 Clos de la Courtine, 93160 Noisy-le-Grand.`,
  },
  {
    title: "Article 2 – Acceptation des CGU",
    content: `L’utilisation du Site implique l’acceptation pleine et entière des présentes CGU. L’utilisateur s’engage à respecter les lois en vigueur et les bonnes pratiques lors de sa navigation.`,
  },
  {
    title: "Article 3 – Accès au Site",
    content: `AMICAL DISTRIBUTION met tout en œuvre pour assurer un accès continu et sécurisé au Site. Toutefois, la société ne saurait être tenue responsable des interruptions, bugs, ou indisponibilités, notamment dues à des causes techniques ou de force majeure.`,
  },
  {
    title: "Article 4 – Propriété intellectuelle",
    content: `Le contenu du Site, incluant textes, images, logos, vidéos, bases de données, est protégé par les droits d’auteur. Toute reproduction, modification ou distribution sans autorisation est interdite.`,
  },
  {
    title: "Article 5 – Données personnelles",
    content: `Les données personnelles recueillies via le Site sont traitées conformément à la politique de confidentialité en vigueur et aux dispositions du Règlement Général sur la Protection des Données (RGPD).`,
  },
  {
    title: "Article 6 – Responsabilité",
    content: `AMICAL DISTRIBUTION ne peut être tenue responsable des dommages directs ou indirects liés à l’utilisation du Site, notamment la propagation de virus ou mauvaises manipulations par l’utilisateur.`,
  },
  {
    title: "Article 7 – Modification des CGU",
    content: `AMICAL DISTRIBUTION se réserve le droit de modifier les présentes CGU à tout moment. Les changements prennent effet dès leur publication sur le Site.`,
  },
  {
    title: "Article 8 – Droit applicable et juridiction",
    content: `Les CGU sont soumises au droit français. Tout litige sera soumis aux tribunaux compétents du ressort de Bobigny, lieu du siège social d’AMICAL DISTRIBUTION.`,
  },
];

export const ConditionsGenerales = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        py: 8,
          background: `linear-gradient(160deg, #e8f5e9 0%, #ffffff 100%)`,
      }}
    >
      <Container maxWidth="md">

<h2
  className="text-4xl md:text-5xl font-bold text-green-800 leading-snug"
  style={{
    textAlign: "center",
    padding: "2rem 1rem", // padding vertical et horizontal
    marginBottom: "2rem", // espace en dessous du titre
  }}
>
  AMICAL DISTRIBUTION <br /> CONDITIONS GÉNÉRALES
</h2>

        {/* CGV Section */}
        <Stack spacing={2} mb={6}>
          <Stack direction="row" spacing={1} alignItems="center" mb={2}>
            <GavelIcon sx={{ color: "#004d40" }} />
            <Typography variant="h4" sx={{ color: "#004d40", fontWeight: 600 }}>
              CGV
            </Typography>
          </Stack>
          {CGV_ARTICLES.map((article, index) => (
            <motion.div
              key={`cgv-${index}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Accordion
                sx={{
                  mb: 2,
                  borderRadius: 2,
                  boxShadow: 3,
                  backgroundColor: index % 2 === 0 ? "#b2dfdb" : "#e0f2f1",
                  "&:before": { display: "none" },
                }}
              >
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {article.title}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ p: 3 }}>
                  <Typography variant="body1" whiteSpace="pre-line">
                    {article.content}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            </motion.div>
          ))}
        </Stack>

        {/* CGU Section */}
        <Stack spacing={2} mb={6}>
          <Stack direction="row" spacing={1} alignItems="center" mb={2}>
            <DescriptionIcon sx={{ color: "#004d40" }} />
            <Typography variant="h4" sx={{ color: "#004d40", fontWeight: 600 }}>
              CGU
            </Typography>
          </Stack>
          {CGU_ARTICLES.map((article, index) => (
            <motion.div
              key={`cgu-${index}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Accordion
                sx={{
                  mb: 2,
                  borderRadius: 2,
                  boxShadow: 3,
                  backgroundColor: index % 2 === 0 ? "#b2dfdb" : "#e0f2f1",
                  "&:before": { display: "none" },
                }}
              >
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {article.title}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ p: 3 }}>
                  <Typography variant="body1" whiteSpace="pre-line">
                    {article.content}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            </motion.div>
          ))}
        </Stack>
      </Container>
    </Box>
  );
};
