import {
  Card,
  CardContent,
  CardActions,
  Avatar,
  Typography,
  Stack,
  Chip,
  Button,
  IconButton,
  Divider,
  Box
} from "@mui/material";
import { Star, StarBorder, Visibility, Edit } from "@mui/icons-material";

export default function UserCard({ user, isFavorite, onToggleFavorite, onView, onEdit }) {
  const isMale = user.gender === "male";

  return (
    <Card sx={{ display: "flex", flexDirection: "column" }}>
      <Box
        sx={{
          height: 6,
          background: isMale
            ? "linear-gradient(90deg, #3b82f6, #6366f1)"
            : "linear-gradient(90deg, #ec4899, #a855f7)"
        }}
      />

      <CardContent sx={{ flexGrow: 1 }}>
        <Stack direction="row" spacing={2} alignItems="center" mb={2}>
          <Avatar
            src={user.avatar}
            alt={user.firstName}
            sx={{
              width: 56,
              height: 56,
              border: "2px solid",
              borderColor: isMale ? "#60a5fa" : "#f472b6"
            }}
          />
          <Box sx={{ minWidth: 0, flexGrow: 1 }}>
            <Typography variant="subtitle1" fontWeight={700} noWrap>
              {user.firstName} {user.lastName}
            </Typography>
            <Typography variant="body2" color="text.secondary" noWrap>
              {user.email}
            </Typography>
          </Box>
          <IconButton
            onClick={() => onToggleFavorite(user.id)}
            color={isFavorite ? "warning" : "default"}
          >
            {isFavorite ? <Star /> : <StarBorder />}
          </IconButton>
        </Stack>

        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
          <Chip
            size="small"
            label={isMale ? "Муж" : "Жен"}
            sx={{
              bgcolor: isMale ? "rgba(59, 130, 246, 0.2)" : "rgba(236, 72, 153, 0.2)",
              color: isMale ? "#93c5fd" : "#f9a8d4",
              fontWeight: 600
            }}
          />
          <Chip
            size="small"
            label={`${user.age} лет`}
            sx={{ bgcolor: "rgba(129, 140, 248, 0.15)", color: "#c7d2fe" }}
          />
          <Chip size="small" variant="outlined" label={user.country} />
        </Box>
      </CardContent>

      <Divider />
      <CardActions sx={{ justifyContent: "space-between", px: 2, bgcolor: "rgba(15, 23, 42, 0.4)" }}>
        <Button size="small" startIcon={<Visibility />} onClick={() => onView(user)}>
          Подробнее
        </Button>
        <IconButton size="small" onClick={() => onEdit({ ...user })}>
          <Edit fontSize="small" />
        </IconButton>
      </CardActions>
    </Card>
  );
}
