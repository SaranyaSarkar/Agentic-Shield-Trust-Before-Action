# AgentShield: Trust Before Action

**An Open-Source Trust and Permission Intelligence Layer for the Agentic Web**

> As AI agents become more autonomous and interconnected, trust should not be assumed. AgentShield brings transparency, explainable risk assessment, and human oversight to agent interactions.

**Built for the Open Agentic Web Challenge 2026–2027**

---

## Overview

AgentShield is an open-source, browser-based application designed to improve transparency, trust awareness, and user control within the emerging Agentic Web.

As AI agents begin discovering, communicating, and collaborating across independent websites, understanding their capabilities and requested permissions becomes increasingly important.

AgentShield addresses this challenge through an interface for discovering agents, inspecting their declared capabilities, evaluating permission-related risks, reviewing interactions, and viewing activity.

The project explores a fundamental principle:

**Agent collaboration should begin with informed trust, not automatic permission.**

## The Problem

Traditional websites primarily rely on direct user interactions. The Agentic Web introduces a new model in which autonomous agents can interact across websites and services.

This evolution creates several challenges:

- **Limited transparency:** Users may not understand what an agent can access or perform.
- **Unclear permissions:** Agents may request capabilities beyond those necessary for a task.
- **Trust uncertainty:** Published agent information does not automatically establish trustworthiness.
- **Reduced user oversight:** Autonomous interactions may occur without meaningful user review.
- **Limited accountability:** Tracking agent communication and authorization decisions can be difficult.

AgentShield aims to address these concerns through explainable permission analysis and user-controlled interaction workflows.

## Our Solution

AgentShield introduces a trust-aware experience for the Open Agentic Web.

Rather than automatically trusting discovered agents, it provides users with information to evaluate interactions and understand potential risks before authorizing sensitive actions.

### Core Features

| Feature | Description |
|---|---|
| Security Command Center | Centralized overview of discovered agents, risk levels, and activity |
| Agent Discovery | Discover compatible agent-enabled websites and inspect published capabilities |
| Risk Analysis | Evaluate permission-related risks using preliminary explainable rules |
| Communication Center | Provide visibility into agent communication workflows |
| Agent Collaboration | Organize and display agent collaboration tasks |
| User Control Center | Review proposed actions through approval and rejection controls |
| Audit Activity | Display application activity for review |

## How AgentShield Works

The intended trust workflow follows six stages:

**1. Discover**

A user provides the URL of a compatible agent-enabled website.

**2. Inspect**

AgentShield retrieves the published agent manifest and inspects its network information.

**3. Analyze**

Declared capabilities and potential permission-related risks are evaluated.

**4. Explain**

AgentShield presents understandable risk indicators to help users review identified concerns.

**5. Authorize**

The user reviews proposed actions and interacts with approval or rejection controls.

**6. Monitor**

Relevant application activity is displayed for review.

### Example Use Case

Consider a travel assistant that needs information from another website.

AgentShield can help the user inspect the external agent's declared capabilities and identify potentially sensitive actions.

If an interaction involves sensitive information or a high-impact operation, the risk analysis can highlight it for additional review.

The user can then make an informed decision about the proposed interaction.

**AgentShield provides preliminary risk indicators, not guarantees that an agent is secure or malicious.**

## Technology Stack

| Technology | Purpose |
|---|---|
| Angular 21.2.33 | Frontend application |
| TypeScript | Application logic and risk analysis |
| HTML5 | Interface structure |
| CSS3 | Responsive user interface |
| Angular Signals | Reactive state management |
| JSON | Agent manifests and network information |
| Git & GitHub | Version control and open-source distribution |

## Open Agentic Web Integration

AgentShield is being developed in the context of the Open Agentic Web initiative by Cognizant AI Labs.

The project explores the following architectural areas:

- Agent discovery through published manifests.
- Inspection of agent network definitions.
- Browser-based agent interaction.
- Communication and collaboration across independent agent networks.
- User oversight of permission-sensitive operations.

The objective is to integrate a trust and permission-awareness layer into an interoperable agent ecosystem.

**Official project:** [Cognizant AI Labs – Agentic Web](https://github.com/cognizant-ai-labs/agentic-web)

## Testing and Validation

Development includes testing against compatible agent-enabled website examples.

### Reference Test Website

**Tidewhistle Guesthouse**

Tidewhistle Guesthouse was used as an external reference website to evaluate AgentShield's discovery and inspection functionality.

It is a separate test website, not part of AgentShield's original implementation or the primary hackathon submission.

The project being developed and submitted is **AgentShield: Trust Before Action**.

### Key Test Scenarios

- Website URL validation.
- Agent manifest retrieval.
- Agent network inspection.
- Preliminary permission-risk classification.
- Approval and rejection interface workflows.
- Activity visibility.
- Network and CORS error handling.
- Browser runtime integration (pending end-to-end implementation).

## Design Principles

**Transparency First**

Make agent capabilities and permission requests understandable.

**Explainability Over Black-Box Scores**

Provide reasons for risk classifications instead of unexplained trust ratings.

**Human Control**

Keep users involved in decisions involving sensitive operations.

**Open Interoperability**

Build around open web technologies and published agent specifications.

**Security by Design**

Treat externally retrieved agent metadata as untrusted until appropriately validated.

## Current Implementation Status

The current version includes:

- Angular application foundation and navigation.
- Consent-oriented agent discovery.
- Agent manifest retrieval.
- Network information inspection.
- Preliminary rule-based risk categorization.
- User control interface.
- Communication and collaboration views.
- Local activity display.

Some workflows currently use local demonstration data. Communication, collaboration, approval controls, and audit activity are not yet connected to an end-to-end external agent execution and authorization system.

The risk analysis is preliminary and should not be treated as a security certification.

## Future Enhancements

- Formal manifest and network schema validation.
- Integration with a browser-based agent runtime.
- Real agent-to-agent communication.
- Actual agent collaboration and delegation.
- Enforced user authorization before external actions.
- Persistent and verifiable audit records.
- Stronger agent identity verification.
- Context-aware permission evaluation.
- End-to-end interoperability and security testing.

## Getting Started

### Prerequisites

- Node.js
- npm
- Angular CLI 21.2.33

### Clone the Repository

```bash
git clone https://github.com/SaranyaSarkar/Agentic-Shield-Trust-Before-Action.git
