# API Documentation

## Auth
- `POST /auth/login` - Authenticate and get JWT token
- `GET /auth/me` - Get current user info

## Predictions
- `POST /predictions/assess-risk` - Submit site conditions, receive risk level & probability.
- `GET /predictions/history` - List all past predictions.

## Analytics
- `GET /analytics/overview` - KPIs for dashboard
- `GET /analytics/risk-trend` - Time series of risk probability
- `GET /analytics/ppe-compliance` - Radar chart data
- `GET /analytics/incident-heatmap` - Heatmap of sites
