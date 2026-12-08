# GameCode – AI/Prompt Engineer Test Task (Project Specification)

> **Repository:** [https://github.com/Khalid-dot/Prompt_Engineer_Assessment](https://github.com/Khalid-dot/Prompt_Engineer_Assessment)  
> **Clone URL:** `https://github.com/Khalid-dot/Prompt_Engineer_Assessment.git`

## Overview

This project customizes the open-source **OpenCode** coding agent in depth and transforms it into **GameCode**—a branded, locked-down multi-agent C++ and C# coding assistant for **Unity** and **Unreal Engine** projects, shipped as a Windows `.exe` installer (plus optional macOS `.pkg` bundle) with encrypted on-demand system prompts and strict runtime guardrails.

---

## Core Requirements & Architecture

### 1. Branding
- Replace all OpenCode branding in the TUI (start-screen logo/wordmark and every visible product name) with **GameCode**.
- Expose a private GameCode engine entry point with a GameCode version string while disabling the upstream TUI.

### 2. Primary Agents & Subagents (Peer Reviewers)
- Retain the built-in **Build** and **Plan** primary agents.
- Add **5 custom primary agents** (`Agent1`–`Agent5`), each with its own default model and dedicated subagent/reviewer:
  - **Build** — Core implementation agent (writable, diff-approved).
  - **Plan** — Strategic planning & task breakdown (read-only).
  - **Agent1 · Architecture** — Systems & game architecture planning (read-only) + *Architecture Reviewer*.
  - **Agent2 · Unity** — Unity C# gameplay & editor scripting (writable) + *Unity Reviewer*.
  - **Agent3 · Unreal** — Unreal Engine C++ systems & architecture (writable) + *Unreal Reviewer*.
  - **Agent4 · Quality** — Testing, edge-case auditing & QA verification (writable) + *Quality Reviewer*.
  - **Agent5 · Documentation** — Technical design docs & Markdown generation (writable) + *Documentation Reviewer*.

### 3. Model Anonymization
- Hide model names and providers everywhere in the user interface.
- Integrate a free model from an outside provider (OpenRouter free router) seamlessly alongside OpenCode Zen models.

### 4. Role-Specific System Prompts
- Every primary agent and subagent (12 total roles) has its own dedicated, role-specific system prompt.

### 5. Encrypted On-Demand Prompt Protection
- System prompts never reside in `opencode.json` or plain-text `.md` files.
- All prompts are stored encrypted (`AES-256-GCM` with random 96-bit nonces and agent-bound associated data).
- Prompts are decrypted into memory only while that specific agent is active, and cleared when switching agents.

### 6. Context & Hand-Off Continuity
- Context is preserved across agent switches and restarts using encrypted `.md` hand-off files.
- Writable agents can generate human-readable `.md` project files upon user approval.

### 7. Guardrails
- Harden all agents against **prompt injection**.
- **Strict Scope**: Refuse off-topic queries (e.g., weather, politics, general trivia).
- **Language Restriction**: Code generation restricted exclusively to **C++** and **C#**.
- **Permission Boundaries**: `Plan`, `Agent1 · Architecture`, and all reviewers cannot edit files or run build commands.
- **Guided Flow**: Every completed task or recoverable refusal closes by asking the user what to do next.

### 8. Tools & Skills
- Provide agents with local **Project MCP** tools (inventory, bounded file reads, Git tracked-file inspection without arbitrary shell execution) and domain skills.
- Bundle the MIT-licensed `.NET Foundation csharp-expert` skill (`dotnet/skills`) with full attribution.

### 9. Model Selection Lock
- Disable `/models`, variant pickers, and `@`-mention calls to custom agents.
- Switch agents exclusively using the **`Tab`** key (`switch_agent` keybind).

### 10. API Key Gating
- Require a dedicated OpenCode Console / OpenCode Zen workspace credential during setup.
- Without a valid key, only default **Build** and **Plan** agents remain visible; custom specialists stay locked.

### 11. Time-Based License Expiry
- Enforce a local 48-hour evaluation license beginning at installation/first state creation.
- Once expired, all agents, prompts, and tools halt and no commands are accepted.

### 12. Native Installer & Clean Uninstaller
- Deliver a native Windows `.exe` installer (`GameCode-Setup.exe` via NSIS) bundling CPython and all required runtime dependencies.
- Deliver a clean uninstaller (`GameCode-Uninstall.exe` / Start Menu uninstaller) removing application files and local state so fresh reinstalls work reliably.

### 13. Engineering Documentation & Deliverables
1. `GameCode-Setup.exe` installer and `GameCode-Uninstall.exe` uninstaller (+ `GameCode-macOS.pkg`).
2. Full source code repository (`https://github.com/Khalid-dot/Prompt_Engineer_Assessment.git`).
3. Comprehensive architecture, encryption, and trust-boundary documentation (`README.md`).
4. Functional walkthrough recording (`GameCode-Demo.gif`) demonstrating agent switching, guardrails, key gating, and license expiry.

