import {
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Paper,
  Stack,
  Avatar,
  Typography,
  IconButton
} from "@mui/material";
import { Star, StarBorder, Visibility, Edit } from "@mui/icons-material";

export default function UsersTable({ users, favorites, onToggleFavorite, onView, onEdit }) {
  return (
    <TableContainer component={Paper} variant="outlined">
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Пользователь</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Пол</TableCell>
            <TableCell>Возраст</TableCell>
            <TableCell>Страна</TableCell>
            <TableCell align="right">Действия</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {users.map((user) => {
            const isFav = favorites.includes(user.id);
            return (
              <TableRow key={user.id} hover>
                <TableCell>
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <Avatar src={user.avatar} sx={{ width: 32, height: 32 }} />
                    <Typography variant="body2" fontWeight={500}>
                      {user.firstName} {user.lastName}
                    </Typography>
                  </Stack>
                </TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>{user.gender}</TableCell>
                <TableCell>{user.age}</TableCell>
                <TableCell>{user.country}</TableCell>
                <TableCell align="right">
                  <IconButton
                    size="small"
                    onClick={() => onToggleFavorite(user.id)}
                    color={isFav ? "warning" : "default"}
                  >
                    {isFav ? <Star fontSize="small" /> : <StarBorder fontSize="small" />}
                  </IconButton>
                  <IconButton size="small" onClick={() => onView(user)}>
                    <Visibility fontSize="small" />
                  </IconButton>
                  <IconButton size="small" onClick={() => onEdit({ ...user })}>
                    <Edit fontSize="small" />
                  </IconButton>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
