import {
  Paper,
  Stack,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button
} from "@mui/material";
import { Star, StarBorder, RestartAlt } from "@mui/icons-material";

export default function FiltersBar({
  search,
  onSearchChange,
  gender,
  onGenderChange,
  country,
  onCountryChange,
  countries,
  sortAge,
  onSortAgeChange,
  onlyFavorites,
  onToggleOnlyFavorites,
  favoritesCount,
  onReset
}) {
  return (
    <Paper sx={{ p: 2, mb: 3 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="center">
        <TextField
          size="small"
          label="Поиск по имени или email"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          sx={{ minWidth: 220, flexGrow: 1 }}
        />

        <FormControl size="small" sx={{ minWidth: 140 }}>
          <InputLabel>Пол</InputLabel>
          <Select value={gender} label="Пол" onChange={(e) => onGenderChange(e.target.value)}>
            <MenuItem value="all">Все</MenuItem>
            <MenuItem value="male">Мужской</MenuItem>
            <MenuItem value="female">Женский</MenuItem>
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 170 }}>
          <InputLabel>Страна</InputLabel>
          <Select value={country} label="Страна" onChange={(e) => onCountryChange(e.target.value)}>
            <MenuItem value="all">Все страны</MenuItem>
            {countries.map((c) => (
              <MenuItem key={c} value={c}>
                {c}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 170 }}>
          <InputLabel>Возраст</InputLabel>
          <Select value={sortAge} label="Возраст" onChange={(e) => onSortAgeChange(e.target.value)}>
            <MenuItem value="none">Без сортировки</MenuItem>
            <MenuItem value="asc">Сначала младшие</MenuItem>
            <MenuItem value="desc">Сначала старшие</MenuItem>
          </Select>
        </FormControl>

        <Button
          variant={onlyFavorites ? "contained" : "outlined"}
          color="warning"
          startIcon={onlyFavorites ? <Star /> : <StarBorder />}
          onClick={onToggleOnlyFavorites}
        >
          Избранное ({favoritesCount})
        </Button>

        <Button variant="text" startIcon={<RestartAlt />} onClick={onReset}>
          Сбросить
        </Button>
      </Stack>
    </Paper>
  );
}
