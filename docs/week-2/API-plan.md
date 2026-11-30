CareerBridge – API Endpoint Plan
1. Introduction

An API (Application Programming Interface) allows the frontend to communicate with the backend and perform actions such as retrieving, creating, updating and deleting data.

This API plan lists the basic REST API endpoints required for the CareerBridge project.

2. API Endpoints
Method	Example Endpoint	Purpose	Access
POST	/api/auth/register	Create a new account	Public
POST	/api/auth/login	Login to the account	Public
GET	/api/opportunities	Browse, search and filter opportunities	Public or logged-in
GET	/api/opportunities/:id	View opportunity details	Public or logged-in
POST	/api/opportunities	Create a new opportunity	Admin
PATCH	/api/opportunities/:id	Edit or update an opportunity	Admin
DELETE	/api/opportunities/:id	Delete or deactivate an opportunity	Admin
POST	/api/applications	Apply to an opportunity	Student
GET	/api/applications/my	View own applications	Student
PATCH	/api/applications/:id/status	Update application status	Admin
3. Expected Input and Output
Register – POST /api/auth/register
Input: Name, email and password.
Output: Account creation confirmation.
Login – POST /api/auth/login
Input: Email and password.
Output: Login confirmation.
Browse Opportunities – GET /api/opportunities
Input: Optional search or filter criteria.
Output: List of available opportunities.
View Opportunity – GET /api/opportunities/:id
Input: Opportunity ID.
Output: Details of the selected opportunity.
Create Opportunity – POST /api/opportunities
Input: Opportunity title, organization, description, type, location, eligibility and deadline.
Output: Opportunity creation confirmation.
Update Opportunity – PATCH /api/opportunities/:id
Input: Opportunity ID and updated details.
Output: Updated opportunity information.
Delete Opportunity – DELETE /api/opportunities/:id
Input: Opportunity ID.
Output: Deletion or deactivation confirmation.
Apply – POST /api/applications
Input: Opportunity ID and application details.
Output: Application submission confirmation.
View My Applications – GET /api/applications/my
Input: Logged-in student's account.
Output: List of the student's applications and their statuses.
Update Application Status – PATCH /api/applications/:id/status
Input: Application ID and new status.
Output: Updated application status confirmation.
4. REST API Methods
GET: Read or retrieve data.
POST: Create new data.
PATCH: Update existing data.
DELETE: Remove or deactivate data.
5. Conclusion

The CareerBridge API plan supports the main project workflow. Students can browse opportunities, apply and track applications, while admins can create and manage opportunities and update application statuses.

Note: These endpoints are planned for the MVP. They are not implemented in Week 2.
