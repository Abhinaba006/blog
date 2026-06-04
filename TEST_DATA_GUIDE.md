# Test Data Seeding & Testing Flow Guide

## Overview
This guide explains how to use the test data seeding script and manually test the application.

## Quick Start

### 1. Seed the Database with Test Data
Run the batch file to populate the database with test data:

```bash
.\SEED_DB.bat
```

This will create:
- **5 Users**: alice@test.com, bob@test.com, charlie@test.com, diana@test.com, eve@test.com
- **10 Tags**: JavaScript, Node.js, MongoDB, Express, REST API, Web Development, Backend, Database, Testing, DevOps
- **5 Blogs**: Each with 2 tags and published status
- **15 Comments**: 3 comments on each blog

### 2. Default Test Login Credentials
```
Email: alice@test.com
Password: Password123!
```

---

## Testing Workflow

### Step 1: Delete Old Test Data
```bash
.\DELETE_DB.bat
```

### Step 2: Seed New Test Data
```bash
.\SEED_DB.bat
```

### Step 3: Login with Postman

#### Using Postman Collection
1. Open the "Login User" request in Postman
2. Set body to:
```json
{
  "email": "alice@test.com",
  "password": "Password123!"
}
```
3. Send the request
4. Copy the token from the response
5. Save it as a Postman environment variable: `{{authToken}}`

### Step 4: Test API Endpoints

#### A. Get All Tags
- **Request**: `GET /api/tags`
- **Response**: List of 10 tags

#### B. Get All Published Blogs
- **Request**: `GET /api/blogs`
- **Response**: List of 5 published blogs with tags

#### C. Get Blog by ID
- **Request**: `GET /api/blogs/:id`
- **Response**: Single blog with all comments

#### D. Get All Users
- **Request**: `GET /api/users`
- **Response**: List of 5 test users

#### E. Get My Profile
- **Request**: `GET /api/users/me`
- **Headers**: `Authorization: Bearer {{authToken}}`
- **Response**: Current user profile (alice)

### Step 5: Test Comments
- **View Comments**: Each blog has 3 comments
- **Comment Authors**: Comments are from various users

---

## Created Test Data Details

### Users
| Email | Name | Role |
|-------|------|------|
| alice@test.com | Alice Johnson | Primary test user |
| bob@test.com | Bob Smith | Content creator |
| charlie@test.com | Charlie Brown | Content creator |
| diana@test.com | Diana Prince | Content creator |
| eve@test.com | Eve Wilson | Content creator |

### Tags (Created by different users)
1. JavaScript (by Alice)
2. Node.js (by Bob)
3. MongoDB (by Charlie)
4. Express (by Diana)
5. REST API (by Eve)
6. Web Development (by Alice)
7. Backend (by Bob)
8. Database (by Charlie)
9. Testing (by Diana)
10. DevOps (by Eve)

### Blogs
| Title | Author | Tags | Published |
|-------|--------|------|-----------|
| Getting Started with Node.js | Alice | Node.js, MongoDB | Yes |
| MongoDB Best Practices | Bob | MongoDB, Express | Yes |
| Building REST APIs | Charlie | REST API, Web Development | Yes |
| Express.js Deep Dive | Diana | Web Development, Backend | Yes |
| Full Stack Development Guide | Eve | Backend, Database | Yes |

### Comments
- Each blog has **3 comments**
- Comments are from different users
- Total: **15 comments**

---

## Postman Testing Tips

1. **Set Environment Variable**: After login, save the token
   - In Postman: `Tests` tab -> Add code to save token
   ```javascript
   pm.environment.set("authToken", pm.response.json().token);
   ```

2. **Use Token in Requests**: Add header
   ```
   Authorization: Bearer {{authToken}}
   ```

3. **Rerun SEED_DB.bat**: If you modify test data, re-run to reset

---

## Common Test Scenarios

### Scenario 1: Create New Blog with Existing Tags
1. Login with alice@test.com
2. Create a blog with tags: JavaScript, REST API
3. Publish it
4. Verify it appears in "Get All Published Blogs"

### Scenario 2: Add Comment to Blog
1. Login with bob@test.com
2. Get a blog ID from "Get All Published Blogs"
3. Add a comment to that blog
4. Verify comment appears when you get blog by ID

### Scenario 3: Filter Blogs by Tag
1. Use tag IDs from "Get All Tags"
2. Query blogs that contain specific tags
3. Verify correct blogs are returned

### Scenario 4: User Profile Management
1. Get all users
2. Get specific user by ID
3. Get your own profile (with token)
4. Verify user information is correct

---

## Notes
- All passwords are: `Password123!`
- All blogs are created in "published" state
- Tags are unique in the database
- Comments have timestamps
- Use `DELETE_DB.bat` before seeding if you want a clean state
