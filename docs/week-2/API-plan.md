 
# CareerBridge – API Endpoint Plan

## 1. Introduction

An API allows the frontend to communicate with the backend and perform actions such as retrieving, creating, updating and deleting data.

## 2. API Endpoints

| Method | Example Endpoint | Purpose | Access |
|---|---|---|---|
| POST | `/api/auth/register` | Create account | Public |
| POST | `/api/auth/login` | Login | Public |
| GET | `/api/opportunities` | Browse, search and filter opportunities | Public or logged-in |
| GET | `/api/opportunities/:id` | View opportunity details | Public or logged-in |
| POST | `/api/opportunities` | Create opportunity | Admin |
| PATCH | `/api/opportunities/:id` | Edit or update opportunity | Admin |
| DELETE | `/api/opportunities/:id` | Delete/deactivate opportunity | Admin |
| POST | `/api/applications` | Apply to an opportunity | Student |
| GET | `/api/applications/my` | View own applications | Student |
| PATCH | `/api/applications/:id/status` | Update application status | Admin |

## 3. Expected Input and Output

### 1. Register
- Method: POST
- Endpoint: `/api/auth/register`
- Input: Name, email and password.
- Output: Account creation confirmation.

### 2. Login
- Method: POST
- Endpoint: `/api/auth/login`
- Input: Email and password.
- Output: Login confirmation.

### 3. Browse Opportunities
- Method: GET
- Endpoint: `/api/opportunities`
- Input: Optional search or filter criteria.
- Output: List of available opportunities.

### 4. View Opportunity
- Method: GET
- Endpoint: `/api/opportunities/:id`
- Input: Opportunity ID.
- Output: Opportunity details.

### 5. Create Opportunity
- Method: POST
- Endpoint: `/api/opportunities`
- Input: Title, organization, description, type, location, eligibility and deadline.
- Output: Opportunity creation confirmation.

### 6. Update Opportunity
- Method: PATCH
- Endpoint: `/api/opportunities/:id`
- Input: Opportunity ID and updated details.
- Output: Updated opportunity information.

### 7. Delete Opportunity
- Method: DELETE
- Endpoint: `/api/opportunities/:id`
- Input: Opportunity ID.
- Output: Deletion or deactivation confirmation.

### 8. Apply to Opportunity
- Method: POST
- Endpoint: `/api/applications`
- Input: Opportunity ID and application details.
- Output: Application submission confirmation.

### 9. View My Applications
- Method: GET
- Endpoint: `/api/applications/my`
- Input: Logged-in student's account.
- Output: List of own applications and statuses.

### 10. Update Application Status
- Method: PATCH
- Endpoint: `/api/applications/:id/status`
- Input: Application ID and new status.
- Output: Updated application status confirmation.

## 4. REST API Methods

- **GET:** Read or retrieve data.
- **POST:** Create new data.
- **PATCH:** Update existing data.
- **DELETE:** Remove or deactivate data.

## 5. Conclusion

The CareerBridge API plan supports the main project workflow. Students can browse opportunities, apply and track applications, while admins can create and manage opportunities and update application statuses.

