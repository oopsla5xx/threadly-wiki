# Database Rule: Naming (PostgreSQL)

Luôn đặt tên tường minh: `{table}_{columns}_{suffix}`. Không dùng tên tự sinh.


| Loại                          | Hậu tố   | Ví dụ                            |
| ----------------------------- | -------- | -------------------------------- |
| Primary key                   | `_pkey`  | `iam_users_pkey`                 |
| Unique constraint             | `_key`   | `iam_users_external_id_key`      |
| Unique index (gồm expression) | `_uidx`  | `iam_users_email_lower_uidx`     |
| Index thường                  | `_idx`   | `iam_users_created_at_idx`       |
| Foreign key                   | `_fkey`  | `iam_users_organization_id_fkey` |
| Check                         | `_check` | `iam_users_status_check`         |


- `UNIQUE (col)` → `_key`. `CREATE UNIQUE INDEX` (kể cả `LOWER(email)`) → `_uidx`, thêm tên biểu thức vào giữa.
- Tối đa 63 ký tự: rút gọn tên cột, giữ nguyên hậu tố.

```sql
CREATE UNIQUE INDEX iam_users_email_lower_uidx ON iam_users (LOWER(email));
CREATE INDEX iam_users_created_at_idx ON iam_users (created_at);

```

# Database Rule: Query naming (sqlc)

Mọi module dùng chung một package `sqlcdb`, nên tên query phải tự suy ra được và không trùng giữa các module:

```
<Động từ><Tên struct sqlc của bảng chính>[By<Cột>|<Phần bổ sung>]
```

Tên struct sqlc sinh từ tên bảng (`iam_users` → `IAMUser`, `iam_registration_challenges` → `IAMRegistrationChallenge`; `iam`, `id`, `otp` là initialism trong `sqlc.yaml`).

| Đúng                                        | Sai                             |
| ------------------------------------------- | ------------------------------- |
| `GetIAMUserByID`                            | `GetUserByID`, `GetIamUserByID` |
| `UpsertIAMRegistrationChallenge`            | `UpsertRegistrationChallenge`   |
| `IncrementIAMRegistrationChallengeAttempts` | `IncrementAttempts`             |

- Tham số dùng `sqlc.arg(name)` khi `$n` nằm trong biểu thức (vd `LOWER(sqlc.arg(email))`), nếu không sqlc sẽ đặt tên field là `Lower`.
- Điều kiện `AND` thụt 2 space, thẳng hàng dưới `WHERE`.

# Database Rule: Primary key

Mọi bảng dùng `id UUID PRIMARY KEY DEFAULT uuidv7()` (có sẵn từ PostgreSQL 18) — không dùng `BIGINT IDENTITY`.

- Go: `uuid.UUID` / `uuid.NullUUID` (`github.com/google/uuid`), map qua `overrides` trong `sqlc.yaml`.
- Handler nhận id từ URL dạng `string` với `binding:"required,uuid"` rồi `uuid.Parse` — id sai định dạng trả 400 thay vì lỗi DB 500.
