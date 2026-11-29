# TaskFlow – Frontend (React + Vite + Tailwind)

Frontend only. It talks to **your** Express + MongoDB backend through Axios.

## Run it
```bash
npm install
cp .env.example .env     # set VITE_API_BASE_URL to your backend
npm run dev              # http://localhost:5173
```

## Where the API code lives
| File | Purpose |
|---|---|
| `src/api/endpoints.js` | Every URL path in one place. Rename a route here only. |
| `src/api/axiosInstance.js` | Base URL, adds `Authorization: Bearer <token>`, turns every failure into an `Error` with `.message`, `.status`, `.errors`. A 401 logs the user out. |
| `src/api/authApi.js`, `taskApi.js`, `categoryApi.js`, `userApi.js` | One function per endpoint. |
| `src/context/DataContext.jsx` | Loads tasks + categories, runs create/update/delete. State changes **only after the request succeeds**. |

## What your backend should return
The frontend accepts several shapes (`[...]`, `{ tasks: [...] }`, `{ data: [...] }`), see `utils/helpers.js`.

- `POST /auth/login` → `{ token, user }` (`user` optional; if missing the app calls `GET /auth/me`)
- `POST /auth/register` → `{ token, user }` to sign in immediately, or any success body to send the person to the login page
- `GET /auth/me` → `{ user }` or the user object
- `GET /tasks` → all of the user's tasks (filtering, sorting and pagination are done in the browser)
- `GET /categories` → all of the user's categories
- Errors: `{ message: "Readable text", errors: { email: "Already used" } }` (`errors` optional). The `message` is shown to the user.
- Documents use `_id` (or `id`). `createdAt` is used for "created" and "newest".

### Request bodies
- **Tasks** (`POST/PUT /tasks`) are `multipart/form-data` (use `multer`, file field name `image`):
  `title, description, category (category id, may be empty), priority (low|medium|high), status (pending|in-progress|completed), dueDate (YYYY-MM-DD), image, removeImage ("true")`.
  `PUT` may contain only some fields (e.g. only `status` when marking complete).
- **Categories**: JSON `{ name, description, color, icon }`
- **Profile**: `PUT /users/profile` is `multipart/form-data`: `name, email, avatar (file), removeAvatar ("true")`
- **Password**: `PUT /users/change-password` JSON `{ currentPassword, newPassword }`
- **Forgot password**: `POST /auth/forgot-password` JSON `{ email }`
- `taskApi.getTask`, `categoryApi.getCategory` and `authApi.resetPassword` are ready but no page uses them yet.

### Deleting a category
The UI tells the user that tasks stay and become "Uncategorized", then reloads tasks. On the backend, unset the category on those tasks
(`Task.updateMany({ category: id }, { $unset: { category: 1 } })`). If an id is left behind, the UI still shows "Uncategorized".

### Images
Return a path like `/uploads/abc.png` (or a full URL). Relative paths are prefixed with `VITE_FILE_BASE_URL`, or with the API URL minus `/api`.
Remember `app.use('/uploads', express.static('uploads'))` and `cors({ origin: 'http://localhost:5173' })`.

## Notes
- Token: stored in `localStorage` when "Remember me" is checked, otherwise `sessionStorage`.
- Notifications (bell) are computed from tasks that are overdue or due within 2 days.
- Dashboard "Pending" = every task that is not completed (in-progress tasks are counted and shown in the hint).
