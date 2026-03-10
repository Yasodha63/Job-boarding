# Project Restructuring TODO List

## Phase 1: Backend Changes
- [ ] 1. Update User model - change role from 'employer' to 'employee'
- [ ] 2. Update auth middleware - change 'employer' to 'employee'
- [ ] 3. Update job routes - change 'employer' to 'employee'
- [ ] 4. Update application routes - change 'employer' to 'employee'
- [ ] 5. Add employee-specific routes in auth controller

## Phase 2: Frontend - Authentication Pages
- [ ] 6. Create EmployeeLoginPage
- [ ] 7. Create CandidateLoginPage
- [ ] 8. Create EmployeeRegisterPage
- [ ] 9. Create CandidateRegisterPage
- [ ] 10. Update App.jsx with new routes

## Phase 3: Employee Dashboard
- [ ] 11. Create EmployeeDashboardLayout with sidebar
- [ ] 12. Create EmployeeOverview component
- [ ] 13. Create PostJob component
- [ ] 14. Create ManageJobs component
- [ ] 15. Create ViewApplicants component
- [ ] 16. Create ProfileSettings component

## Phase 4: Candidate Dashboard
- [ ] 17. Create CandidateDashboardLayout with sidebar
- [ ] 18. Create CandidateOverview component
- [ ] 19. Create BrowseJobs component
- [ ] 20. Create AppliedJobs component
- [ ] 21. Create CandidateProfileSettings component

## Phase 5: Final Updates
- [ ] 22. Update Navbar with new links
- [ ] 23. Test all functionality
