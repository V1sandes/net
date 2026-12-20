import { useState, useEffect, useMemo } from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Pagination,
  CircularProgress,
  Alert,
  ToggleButton,
  ToggleButtonGroup,
  Stack
} from "@mui/material";
import { ViewModule, ViewList } from "@mui/icons-material";
import { loadUsersFromApi } from "./api";
import FiltersBar from "./components/FiltersBar";
import UserCard from "./components/UserCard";
import UsersTable from "./components/UsersTable";
import { ViewUserDialog, EditUserDialog } from "./components/UserDialogs";

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [gender, setGender] = useState("all");
  const [country, setCountry] = useState("all");
  const [sortAge, setSortAge] = useState("none");
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const [viewMode, setViewMode] = useState("cards");
  const [page, setPage] = useState(1);
  const usersPerPage = 12;

  const [viewUser, setViewUser] = useState(null);
  const [editUser, setEditUser] = useState(null);

  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("exam_favorites") || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    loadUsersFromApi()
      .then((list) => setUsers(list))
      .catch((err) => setError(err.message || "Ошибка загрузки"))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    localStorage.setItem("exam_favorites", JSON.stringify(favorites));
  }, [favorites]);

  const countries = useMemo(
    () => [...new Set(users.map((u) => u.country))].sort(),
    [users]
  );

  const processedUsers = useMemo(() => {
    const query = search.trim().toLowerCase();

    const filtered = users.filter((u) => {
      const fullName = `${u.firstName} ${u.lastName}`.toLowerCase();
      const matchesSearch =
        !query || fullName.includes(query) || u.email.toLowerCase().includes(query);
      const matchesGender = gender === "all" || u.gender === gender;
      const matchesCountry = country === "all" || u.country === country;
      const matchesFav = !onlyFavorites || favorites.includes(u.id);
      return matchesSearch && matchesGender && matchesCountry && matchesFav;
    });

    if (sortAge === "asc") return [...filtered].sort((a, b) => a.age - b.age);
    if (sortAge === "desc") return [...filtered].sort((a, b) => b.age - a.age);
    return filtered;
  }, [users, search, gender, country, sortAge, onlyFavorites, favorites]);

  const totalPages = Math.ceil(processedUsers.length / usersPerPage);

  const currentUsers = useMemo(() => {
    const start = (page - 1) * usersPerPage;
    return processedUsers.slice(start, start + usersPerPage);
  }, [processedUsers, page]);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleResetFilters = () => {
    setSearch("");
    setGender("all");
    setCountry("all");
    setSortAge("none");
    setOnlyFavorites(false);
    setPage(1);
  };

  const handleSaveEdit = () => {
    if (!editUser) return;
    setUsers((prev) => prev.map((u) => (u.id === editUser.id ? editUser : u)));
    setEditUser(null);
  };

  if (loading) {
    return (
      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", mt: 12, gap: 2 }}>
        <CircularProgress />
        <Typography color="text.secondary">Загрузка пользователей из API...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="sm" sx={{ mt: 8 }}>
        <Alert
          severity="error"
          action={<Button onClick={() => window.location.reload()}>Повторить</Button>}
        >
          {error}
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Users Dashboard
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Найдено пользователей: {processedUsers.length}
          </Typography>
        </Box>

        <ToggleButtonGroup
          value={viewMode}
          exclusive
          onChange={(_, next) => next && setViewMode(next)}
          size="small"
        >
          <ToggleButton value="cards">
            <ViewModule sx={{ mr: 1 }} /> Карточки
          </ToggleButton>
          <ToggleButton value="table">
            <ViewList sx={{ mr: 1 }} /> Таблица
          </ToggleButton>
        </ToggleButtonGroup>
      </Stack>

      <FiltersBar
        search={search}
        onSearchChange={(val) => {
          setSearch(val);
          setPage(1);
        }}
        gender={gender}
        onGenderChange={(val) => {
          setGender(val);
          setPage(1);
        }}
        country={country}
        onCountryChange={(val) => {
          setCountry(val);
          setPage(1);
        }}
        countries={countries}
        sortAge={sortAge}
        onSortAgeChange={setSortAge}
        onlyFavorites={onlyFavorites}
        onToggleOnlyFavorites={() => {
          setOnlyFavorites((v) => !v);
          setPage(1);
        }}
        favoritesCount={favorites.length}
        onReset={handleResetFilters}
      />

      {currentUsers.length === 0 ? (
        <Alert severity="info">По заданным фильтрам пользователи не найдены.</Alert>
      ) : viewMode === "cards" ? (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: 2.5
          }}
        >
          {currentUsers.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              isFavorite={favorites.includes(user.id)}
              onToggleFavorite={toggleFavorite}
              onView={setViewUser}
              onEdit={setEditUser}
            />
          ))}
        </Box>
      ) : (
        <UsersTable
          users={currentUsers}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          onView={setViewUser}
          onEdit={setEditUser}
        />
      )}

      {totalPages > 1 && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={(_, val) => setPage(val)}
            color="primary"
          />
        </Box>
      )}

      <ViewUserDialog user={viewUser} onClose={() => setViewUser(null)} />
      <EditUserDialog
        user={editUser}
        onChange={setEditUser}
        onClose={() => setEditUser(null)}
        onSave={handleSaveEdit}
      />
    </Container>
  );
}
