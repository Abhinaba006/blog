# Quick Reference - Test Data & Commands

## Run Commands

### Option 1: Using Batch Files (Windows)
```bash
.\SEED_DB.bat        # Seed database with test data
.\DELETE_DB.bat      # Delete all database data
```

### Option 2: Using npm Scripts
```bash
npm run seed         # Seed database with test data
npm run delete-db    # Delete all database data
```

### Option 3: Using Node Directly
```bash
node seedDatabase.js
node deleteDb.js
```

---

## Test Login Credentials

**Primary User:**
- Email: `alice@test.com`
- Password: `Password123!`

**All Test Users:**
- alice@test.com
- bob@test.com
- charlie@test.com
- diana@test.com
- eve@test.com

(Same password for all: `Password123!`)

---

## Test Data Summary

- **5 Users** ✓
- **10 Tags** ✓
- **5 Published Blogs** ✓
- **15 Comments** (3 per blog) ✓
- **Each blog has 2 tags** ✓

---

## Quick Testing Checklist

- [ ] Run `npm run seed`
- [ ] Login with alice@test.com / Password123!
- [ ] Get auth token from login response
- [ ] Test GET /api/tags
- [ ] Test GET /api/blogs
- [ ] Test GET /api/users
- [ ] Test GET /api/users/me (with token)
- [ ] Create a new blog
- [ ] Add a comment to a blog
- [ ] View blog with comments

---

## API Test Endpoints

```
GET    /api/users                 # Get all users
GET    /api/users/me              # Get current user (requires auth)
GET    /api/users/:id             # Get user by ID

GET    /api/tags                  # Get all tags
POST   /api/tags                  # Create tag (requires auth)
PUT    /api/tags/:id              # Update tag
DELETE /api/tags/:id              # Delete tag

GET    /api/blogs                 # Get all blogs
GET    /api/blogs/:id             # Get blog by ID
POST   /api/blogs                 # Create blog (requires auth)
PUT    /api/blogs/:id             # Update blog (requires auth)
DELETE /api/blogs/:id             # Delete blog (requires auth)

GET    /api/comments              # Get all comments
POST   /api/comments              # Create comment (requires auth)
PUT    /api/comments/:id          # Update comment (requires auth)
DELETE /api/comments/:id          # Delete comment (requires auth)

POST   /login                      # Login user
POST   /logout                     # Logout user (requires auth)
```

---

## Notes

- Use `env-cmd -f ./config/dev.env` prefix to use development environment
- All test data includes timestamps
- Blogs are created in published state by default
- Comments are automatically timestamped
- Use `DELETE_DB.bat` before seeding if you want a clean reset
