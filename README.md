# AgentShield – Trust Before Action

<p align="center">
  <img src="Overview%20of%20Web%20Application.png" alt="AgentShield Security Command Center" width="100%">
</p>

**An Open-Source Trust and Permission Intelligence Layer for the Agentic Web**

## Overview

AgentShield is an Angular-based application developed for the Cognizant AI Labs Open Agentic Web Challenge 2026–2027.

As AI agents begin discovering and interacting with other agents across independent websites, users need visibility into agent capabilities, potential risks, and actions that may require their permission.

AgentShield explores a trust and user-control layer that helps users inspect discovered agents, understand their declared capabilities, review risk indicators, and maintain visibility over agent interactions.

## Problem We Address

In an emerging Agentic Web ecosystem, agents can communicate and collaborate across different platforms. However, users may not always have a clear understanding of:

- Which agents are being discovered.
- What capabilities those agents declare.
- Whether an action could involve sensitive operations.
- When human review or approval may be appropriate.
- How agent-related activity can be monitored.

AgentShield aims to make these interactions more transparent and understandable.

## Key Features

- **Security Overview:** A central dashboard displaying agent information, risk indicators, approval requests, and recent activity.
- **Agent Discovery:** Discover agent-enabled websites through their published `agent-manifest.json`.
- **Network Inspection:** Retrieve and inspect declared agent network information and capabilities.
- **Risk Analysis:** Apply preliminary rule-based checks to identify potentially sensitive capabilities.
- **User Control Center:** Review simulated requests and interact with approval or rejection controls.
- **Communication Center:** Explore agent communication information and collaboration views.
- **Agent Collaboration:** View simulated collaboration tasks between agents.
- **Audit Activity:** Review application activity recorded during the browser session.

## How It Works

AgentShield follows a discovery and review workflow:

1. **Discover:** The user enters an agent-enabled website URL and reviews a consent prompt.
2. **Inspect:** The application retrieves the website's `agent-manifest.json`.
3. **Analyze:** The declared network information and capabilities are inspected.
4. **Assess Risk:** Preliminary rule-based checks identify potentially sensitive capabilities.
5. **Review:** The user can inspect risk indicators and proposed interactions.
6. **User Control:** Approval and rejection controls demonstrate human review.
7. **Monitor:** Relevant application activity is displayed in the audit view.

The current implementation includes agent discovery, manifest retrieval, network inspection, and preliminary risk analysis. Communication, collaboration, approval records, and audit activity use local demonstration data. Enforced authorization of external actions and complete agent-to-agent execution are future development areas.

## Technology Stack

| Technology | Purpose |
|---|---|
| Angular 21 | Frontend application |
| TypeScript | Application logic |
| HTML5 | Application structure |
| CSS3 | Styling and responsive layout |
| Angular Signals | Reactive state management |
| JSON | Agent manifest and network data |
| Node.js | Development environment |
| npm | Package management |

## Open Agentic Web Integration

AgentShield is developed in the context of the Cognizant AI Labs Open Agentic Web initiative.

The project explores important Agentic Web concepts:

- Agent discovery through published manifests.
- Inspection of agent networks and declared capabilities.
- Interaction between independent agent-enabled websites.
- Risk awareness and user oversight.
- Human involvement before potentially sensitive actions.

The application has been tested against reference agentic website examples from the official Open Agentic Web repository.

**Official Repository:**  
https://github.com/cognizant-ai-labs/agentic-web

## Testing

### Reference Test Website: Tidewhistle Guesthouse

Tidewhistle Guesthouse, an agent-enabled website example from the Cognizant AI Labs Open Agentic Web repository, was used as an external reference test website.

Testing covered:

- Website discovery.
- Agent manifest retrieval.
- Network information inspection.
- Front agent and network agent identification.
- Declared capability inspection.
- Preliminary risk analysis.

The Tidewhistle Guesthouse reference website was served locally during testing and is separate from the AgentShield application.

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/SaranyaSarkar/Agentic-Shield-Trust-Before-Action.git
```

### 2. Navigate to the Project

```bash
cd Agentic-Shield-Trust-Before-Action
```

### 3. Install Dependencies

```bash
npm ci
```

### 4. Start the Development Server

```bash
npx ng serve
```

Open the application in your browser:

http://localhost:4200/

### 5. Build the Application

```bash
npx ng build
```

## Project Links

- **GitHub Repository:** https://github.com/SaranyaSarkar/Agentic-Shield-Trust-Before-Action
- **Official Open Agentic Web Repository:** https://github.com/cognizant-ai-labs/agentic-web
- **Live Demo:** To be added after deployment.
- **Local Development:** http://localhost:4200/

## Developer

**S J Saranya**

Individual Participant  
Cognizant AI Labs Open Agentic Web Challenge 2026–2027

---

**AgentShield – Trust Before Action.**
