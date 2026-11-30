CareerBridge – API Endpoint Plan

1. Introduction

An API (Application Programming Interface) allows the frontend to communicate with the backend and perform actions such as retrieving, creating, updating and deleting data.

This API plan lists the basic REST API endpoints required for the CareerBridge project.

2. API Endpoints

Method| Example Endpoint| Purpose| Access
POST| "/api/auth/register"| Create a new account| Public
POST| "/api/auth/login"| Login to the account| Public
GET| "/api/opportunities"| Browse, search and filter opportunities| Public or logged-in
GET| "/api/opportunities/:id"| View opportunity details| Public or logged-in
POST| "/api/opportunities"| Create a new opportunity| Admin
PATCH| "/api/opportunities/:id"| Edit or update an opportunity| Admin
DELETE| "/api/opportunities/:id"| Delete or deactivate an opportunity| Admin
POST| "/api/applications"| Apply to an opportunity| Student
GET| "/api/applications/my"| View own applications| Student
PATCH| "/api/applications/:id/status"| Update application status| Admin

3. Expected Input and Output

1. Register – POST "/api/auth/register"
   
   - Input: Name, email and password.
   - Output: Account creation confirmation.

2. Login – POST "/api/auth/login"
   
   - Input: Email and password.
   - Output: Login confirmation.

3. Browse Opportunities – GET "/api/opportunities"
   
   - Input: Optional search or filter criteria.
   - Output: List of available opportunities.

4. View Opportunity – GET "/api/opportunities/:id"
   
   - Input: Opportunity ID.
   - Output: Details of the selected opportunity.

5. Create Opportunity – POST "/api/opportunities"
   
   - Input: Opportunity title, organization, description, type, location, eligibility and deadline.
   - Output: Opportunity creation confirmation.

6. Update Opportunity – PATCH "/api/opportunities/:id"
   
   - Input: Opportunity ID and updated details.
   - Output: Updated opportunity information.

7. Delete Opportunity – DELETE "/api/opportunities/:id"
   
   - Input: Opportunity ID.
   - Output: Deletion or deactivation confirmation.

8. Apply – POST "/api/applications"
   
   - Input: Opportunity ID and application details.
   - Output: Application submission confirmation.

9. View My Applications – GET "/api/applications/my"
   
   - Input: Logged-in student's account.
   - Output: List of the student's applications and their statuses.

10. Update Application Status – PATCH "/api/applications/:id/status"
    
    - Input: Application ID and new status.
    - Output: Updated application status confirmation.

4. REST API Methods

- GET: Read or retrieve data.
- POST: Create new data.
- PATCH: Update existing data.
- DELETE: Remove or deactivate data.

5. Conclusion

The CareerBridge API plan supports the main project workflow. Students can browse opportunities, apply and track applications, while admins can create and manage opportunities and update application statuses.
