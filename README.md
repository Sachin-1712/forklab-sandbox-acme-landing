# ForkLab Sandbox — Acme Landing

This is a sandbox repository for **ForkLab’s Variant Arena** demo.

## Purpose
This repo acts as the "sandbox repo" that ForkLab uses to demonstrate the A/B frontend variant workflow. It is intentionally small and uses a simple tech stack (Node.js/Express/Plain HTML) to ensure fast and reliable execution inside BrowserPod sandboxes.

## How to Run Locally

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the server**:
   ```bash
   npm start
   ```

3. **Run smoke tests**:
   ```bash
   npm test
   ```

## How ForkLab Uses This Repo
- ForkLab clones this repo into multiple isolated BrowserPod instances.
- AI agents generate solution variants based on issues in `ISSUES.md`.
- Every variant is verified by running `npm test`.
- The user can then compare the live previews of each variant before merging.

---
*Created for the AI in the Box hackathon.*
