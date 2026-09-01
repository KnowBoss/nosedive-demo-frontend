# nosedive-sandbox-frontend

A minimal React and TypeScript view for the sandbox health API.

## Run

Install dependencies and start the frontend:

```sh
npm install
npm run dev
```

Open the URL Vite prints (normally [http://localhost:5173](http://localhost:5173)).
The app expects a health API at `<api base URL>/health`; its default API base URL is
`http://localhost:8000`. Set `VITE_API_BASE_URL` to configure a different API.

```sh
VITE_API_BASE_URL=https://api.example.com npm run dev
```
