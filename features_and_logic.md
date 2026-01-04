# Camera Booking System - Features and Logic Documentation

## 1. Project Overview
This project is a comprehensive **Studio Management and Camera Booking System** that includes live streaming capabilities, chat functionality, and basic role-based access control.

## 2. Implemented Features (Verified)

### 2.1. Security & Access Control
- **Authentication**: JWT (JSON Web Tokens) based stateless authentication.
- **Password Security**: `BCryptPasswordEncoder` is configured for hashing passwords.
- **Authorization**: Role-based access control (Admin, User, Photographer, Developer).
- **CORS Policy**: Configured to allow specific origins (e.g., `http://localhost:5173`).
- **Audit**: Basic JPA Auditing (`@CreatedBy`, `@LastModifiedDate`) is enabled.
- **Rate Limiting**: Implemented via `RateLimitFilter` using **Bucket4j**. Protection enabled on `/api/auth/` endpoints (10 login attempts/minute).
- **Refresh Tokens**: Full implementation with `RefreshToken` entity and `/api/users/refresh` endpoint.
- **WebSocket Security**: `WebSocketAuthInterceptor` protects `CONNECT` frames by validating JWTs.

### 2.2. Studio Booking System
- **Entities**: `Booking`, `Photographer`.
- **Relationship**: 
    - `Booking` -> `Photographer` (Direct `@ManyToOne`).
    - `Booking` -> `User` (Customer) is **Loosely Coupled** (stores `customerId` ID only, allowing cross-DB references).
- **Statuses**: `PENDING`, `CONFIRMED`, `CANCELLED` flow exists.

### 2.3. Live Streaming Architecture
- **Deployment Scripts**:
    - `docker-compose.yml`: For managing Database, Backend, Frontend, and Kurento services.
    - `.github/workflows/maven.yml`: GitHub Actions workflow for automated Maven builds on push.
- **WebSocket**: `WebSocketConfig`, `WebSocketBrokerConfig`, `SignalingSocketHandler`, `StreamWebSocketHandler`.
- **Media Server**: **Kurento** managed via `Docker`.
- **Core**: WebRTC via Kurento Media Server (KMS).
- **Signaling**: Custom WebSocket handler (`StreamWebSocketHandler.java`) exchanging SDP offers/answers and ICE candidates.
- **NAT Traversal (STUN/TURN)**:
    - **Backend**: Configured in `application.properties` and exposed securely via `WebRtcConfigController`.
    - **Frontend**: Dynamic fetching of ICE servers in `Broadcast.jsx` and `Viewer.jsx`.
    - **Infrastructure**: Kurento configured with `stun.l.google.com` via Docker environment variables.
- **Flow**: Broadcaster creates pipeline -> Viewer connects to same pipeline via `WebRtcEndpoint`.
- **Security**:
    - **Booking Authorization**: `startStream` validates that the connected user (Principal) is the assigned Photographer for the booking.
    - **Viewer Authorization**: `viewStream` enforces access control. Only the assigned Customer (and Photographer) can view Private events. Public events (`isPublic=true`) are accessible to all.
- **Recording**:
    - **Logic**: `RecorderEndpoint` records streams to `.webm` format.
    - **Storage**: Docker volume `./recordings` mapped to `/tmp/recordings` in Kurento container.
- **Robustness**:
    - **Heartbeat**: Frontend sends `ping` every 10s. Backend validation of active sessions.
    - **Cleanup**: Scheduled task runs every 30s to remove stale sessions (>60s inactivity) and release Kurento resources.

### 2.4. Error Handling
- **Global Handler**: `GlobalExceptionHandler.java` exists.
- **Scope**: Handles `AccessDenied`, `BadCredentials`, `MethodArgumentNotValid` (Validation errors), and generic `Exception`.

### 2.5. Real-time Chat
- **Logic**: WebSocket based chat (`/topic/public`, `/user/queue/private`).
- **Storage**: Messages saved to DB entities `ChatRoom` and `ChatMessage`.

---

## 3. Gap Analysis / Missing Features (Roadmap)
*The following features are **NOT** currently present in the codebase but are recommended for production:*

### 3.1. Advanced Security (Missing)
- ❌ **Role Granularity**: Currently `isPublic` is a simple boolean. More complex rules (e.g., "Allow specific email list") are not yet implemented.

### 3.2. Streaming Production Readiness (Missing)
- ❌ **Adaptive Bitrate**: No transcoding/simulcast logic (all viewers receive source quality).

### 3.3. Infrastructure (Missing)
- ❌ **Kubernetes**: No Kubernetes manifests or Helm charts.
- ❌ **Monitoring**: No Prometheus/Grafana integration for Kurento metrics.
- ❌ **Centralized Logging**: No ELK Stack (Elasticsearch, Logstash, Kibana) or similar integration.

## 4. Database Schema Relationships (Current Status)
- **User (1) -- (* via ID) -- Booking**: Users are decoupled from Bookings.
- **Booking (1) -- (1) -- Photographer**: Direct relationship.
- **Company (1) -- (1) -- TenantConfig**: Multi-tenancy setup exists.
- **Note**: `Payment` entity exists but full payment gateway integration (Stripe/Razorpay) appears to be a stub/service layer implementation.
