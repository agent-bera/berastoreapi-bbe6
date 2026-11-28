# BeraStoreAPI

Built with Agent Bera on BERAHOST from the prompt:

> Bera, build a production-ready REST API called BeraStore API for an e-commerce platform. Implement: - User registration and authentication. - Product management. - Product categories. - Product search and filtering. - Shopping cart. - Orders and order history. - Admin management endpoints. - Pagination. - Request validation. - Rate limiting. - Secure authentication. - Centralized error handling. Technical requirements: - Node.js. - Express.js. - PostgreSQL. - JWT authentication. - Environment-based configuration. - RESTful API architecture. Also create complete API documentation with endpoint descriptions, request examples and response examples. Execution: 1. Build the API. 2. Configure the database. 3. Implement all endpoints. 4. Test endpoints with actual HTTP requests. 5. Run syntax checks and automated tests. 6. Fix discovered errors. 7. Create a GitHub repository for the project. 8. Push the source code. 9. Deploy to BeraHost. 10. Verify the health endpoint and production API. Return the GitHub URL, API base URL, documentation URL, deployment status, actual test results and any unresolved errors.

## API

- `GET /api/health`
- `GET /api/users`
- `POST /api/users`
- `GET /api/users/1`
- `PUT /api/users/1`
- `DELETE /api/users/1`
- `GET /api/categories`
- `POST /api/categories`
- `GET /api/categories/1`
- `PUT /api/categories/1`
- `DELETE /api/categories/1`

## Run

```
npm install
npm start
```

The server listens on `process.env.PORT`. Data is stored in Postgres when DATABASE_URL is set, otherwise in memory (resetting on restart).
