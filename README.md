Technical Design Document: Adaptive Quiz System
===============================================

1\. Overview
------------

This document outlines the Low-Level Design (LLD) and architectural decisions for the Adaptive Quiz System. The primary goal is to provide a stabilized, consistent, and idempotent user experience using a Redis-backed Next.js application.

2\. Core Architectural Principles
---------------------------------

### 2.1 Adaptive Hysteresis Logic

A common failure in adaptive systems is **Ping-Pong Instability**, where a user's difficulty level fluctuates too rapidly. This system implements a **Hysteresis Band** to stabilize the experience.

*   **Mechanism**: A confidence buffer tracks user momentum.
    
*   **Leveling Up**: Instead of an immediate jump, a user must achieve a confidence threshold (e.g., +1) at their current level before the difficulty increments.
    
*   **Leveling Down**: Similarly, the system requires a failure at the current level to drop difficulty, preventing a single "mis-click" from ruining the challenge curve.
    

### 2.2 API Idempotency

To ensure production readiness, the system handles network retries and accidental double-clicks through **State Versioning**.

*   **Version Control**: Every user state stored in Redis includes a stateVersion.
    
*   **Validation**: When an answer is submitted, the server compares the incoming stateVersion from the client with the one stored in Redis.
    
*   **Conflict Resolution**: If versions do not match, the request is rejected as stale (HTTP 409). This guarantees that each question is scored exactly once.
    

3\. Data Consistency & Storage
------------------------------

### 3.1 Strong Consistency with Redis

The system prioritizes **Strong Consistency** over Eventual Consistency.

*   **Atomic Pipelines**: User state updates (score, streak, max streak) and leaderboard updates are performed in an atomic Redis transaction/pipeline.
    
*   **State Store**: User progress is stored as a serialized JSON object indexed by userId.
    
*   **Global Leaderboard**: Implemented using **Redis Sorted Sets (ZSET)**, allowing for $O(\\log N)$ ranking and retrieval of the top performers.
    

### 3.2 Mathematical Model

The scoring and progression follow a deterministic model:

$$Score\_{new} = Score\_{current} + 10$$$$D\_{next} = \\begin{cases} D + 1 & \\text{if } isCorrect \\text{ and } confidence \\ge 1 \\\\ D - 1 & \\text{if } \\neg isCorrect \\text{ and } D > 1 \\\\ D & \\text{otherwise} \\end{cases}$$

4\. Operational Considerations
------------------------------

### 4.1 Scalability

By offloading state to Redis, the Next.js application remains **stateless**. This allows the API to scale horizontally across multiple containers without losing user session data.

### 4.2 Error Handling & Self-Healing

*   **Session Fallback**: If a user's session is missing from Redis (due to eviction or restart), the submit route automatically re-initializes a default state rather than crashing, ensuring a seamless user experience.
    
*   **Input Sanitization**: All answers are trimmed and normalized before comparison to prevent "correct" answers from failing due to whitespace.
    

5\. Deployment logic
--------------------

The system is orchestrated via docker-compose, linking the Next.js service to a persistent Redis instance.

*   **Network**: Internal Docker bridge network for secure communication between App and DB.
    
*   **Environment**: Configurable via .env for easy transition from development to production.
    

Demo Video Link:
----------------

[https://youtu.be/vHRHhwahNrU](https://youtu.be/vHRHhwahNrU)