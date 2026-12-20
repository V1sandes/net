import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Stack,
  Avatar,
  Typography,
  TextField
} from "@mui/material";

export function ViewUserDialog({ user, onClose }) {
  return (
    <Dialog open={Boolean(user)} onClose={onClose} fullWidth maxWidth="xs">
      {user && (
        <>
          <DialogTitle>Профиль пользователя</DialogTitle>
          <DialogContent dividers>
            <Stack alignItems="center" spacing={1.5} mb={2}>
              <Avatar src={user.avatar} sx={{ width: 96, height: 96 }} />
              <Typography variant="h6">
                {user.firstName} {user.lastName}
              </Typography>
            </Stack>
            <Stack spacing={1}>
              <Typography variant="body2">Email: {user.email}</Typography>
              <Typography variant="body2">Телефон: {user.phone}</Typography>
              <Typography variant="body2">Пол: {user.gender}</Typography>
              <Typography variant="body2">Возраст: {user.age}</Typography>
              <Typography variant="body2">Страна: {user.country}</Typography>
              <Typography variant="body2">Город: {user.city}</Typography>
              <Typography variant="body2">Адрес: {user.street}</Typography>
              <Typography variant="body2">Регистрация: {user.registeredDate}</Typography>
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={onClose}>Закрыть</Button>
          </DialogActions>
        </>
      )}
    </Dialog>
  );
}

export function EditUserDialog({ user, onChange, onClose, onSave }) {
  return (
    <Dialog open={Boolean(user)} onClose={onClose} fullWidth maxWidth="xs">
      {user && (
        <>
          <DialogTitle>Редактировать пользователя</DialogTitle>
          <DialogContent dividers>
            <Stack spacing={2} mt={1}>
              <TextField
                label="Имя"
                size="small"
                value={user.firstName}
                onChange={(e) => onChange({ ...user, firstName: e.target.value })}
              />
              <TextField
                label="Фамилия"
                size="small"
                value={user.lastName}
                onChange={(e) => onChange({ ...user, lastName: e.target.value })}
              />
              <TextField
                label="Email"
                size="small"
                value={user.email}
                onChange={(e) => onChange({ ...user, email: e.target.value })}
              />
              <TextField
                label="Страна"
                size="small"
                value={user.country}
                onChange={(e) => onChange({ ...user, country: e.target.value })}
              />
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={onClose}>Отмена</Button>
            <Button variant="contained" onClick={onSave}>
              Сохранить
            </Button>
          </DialogActions>
        </>
      )}
    </Dialog>
  );
}
