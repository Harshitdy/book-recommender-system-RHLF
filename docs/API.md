API Spec

Base URL: http://localhost:8000

- GET `/recommend?user_id=<id>&n=10`
  - Response: `[ { isbn, title, author, publisher, year, image_url_m, score }, ... ]`

- POST `/feedback`
  - Body: `{ "user_id": "test_user", "isbn": "0316769487", "action": "like" }`
  - Response: `{ reward: 1|0, recommendations: [...], status: { like_rate, last_reward, total_interactions } }`

- POST `/train/offline`
  - Runs embedding computation and initializes the service
  - Response: `{ status, embedding_dim, num_books }`

- GET `/model/status`
  - Response: `{ total_interactions, total_likes, cumulative_reward, like_rate, last_reward }`


