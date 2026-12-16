
import { Component, computed, signal } from '@angular/core';

type View =
  | 'overview'
  | 'discovery'
  | 'approvals'
  | 'communication'
  | 'collaboration'
  | 'activity';

type RiskLevel = 'Low' | 'Medium' | 'High' | 'Needs review';

interface Agent {
  id: number;
  name: string;
  description: string;
  url: string;
  risk: 'Low' | 'Medium' | 'High';
  status: 'Active' | 'Under review' | 'Blocked';
  permissions: string[];
}

interface Approval {
  id: number;
  agent: string;
  action: string;
  detail: string;
  risk: 'Medium' | 'High';
  status:
    | 'Pending'
    | 'Approved'
    | 'Rejected'
    | 'Held'
    | 'Changes requested'
    | 'Revoked';
  purpose?: string;
  consequence?: string;
  requestedPermissions?: string[];
  decisionNote?: string;
}

interface CommunicationMessage {
  id: number;
  from: string;
  to: string;
  type: 'Request' | 'Response' | 'Handoff';
  content: string;
  status: 'Simulated';
  time: string;
}

interface CollaborationSubtask {
  id: number;
  agent: string;
  description: string;
  status: 'Assigned' | 'In progress' | 'Completed';
  result: string;
}

interface CollaborationTask {
  id: number;
  title: string;
  description: string;
  status: 'Created' | 'In progress' | 'Completed';
  agents: string[];
  subtasks: CollaborationSubtask[];
  createdAt: string;
}

interface DiscoveredCapability {
  name: string;
  description: string;
  toolbox?: string;
  hasPublishedDescription: boolean;
  risk: RiskLevel;
  category: string;
  reason: string;
  recommendation: string;
}

interface DiscoveredNetwork {
  name: string;
  description: string;
  frontMan: string;
  tags: string[];
  sampleQueries: string[];
  tools: string[];
  networkAgents: DiscoveredCapability[];
  websiteActions: DiscoveredCapability[];
}

interface ManifestNetwork {
  name: string;
  front_man: string;
  hocon: string;
}

interface AgentManifest {
  brand?: string;
  networks: ManifestNetwork[];
}

interface NetworkTool {
  name: string;
  description?: string;
  function?: {
    description?: string;
    parameters?: unknown;
  };
  toolbox?: string;
  tools?: string[];
}

interface NetworkDefinition {
  metadata?: {
    description?: string;
    sample_queries?: string[];
  };
  tools: NetworkTool[];
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly activeView = signal<View>('overview');
  readonly searchText = signal('');
  readonly discoveryUrl = signal('');
  readonly discoveryMessage = signal('');
  readonly discoveryConsentRequested = signal(false);
  readonly discoveryLoading = signal(false);
  readonly discoveredBrand = signal('');
  readonly discoveredNetworks = signal<DiscoveredNetwork[]>([]);
  readonly discoveredManifestUrl = signal('');
  readonly selectedAgent = signal<Agent | null>(null);

  // AGENT INVENTORY

  readonly agents = signal<Agent[]>([
    {
      id: 1,
      name: 'Research Assistant',
      description: 'Illustrative example: collects and summarizes public research information.',
      url: 'https://research.example.com',
      risk: 'Low',
      status: 'Active',
      permissions: ['Read public web pages', 'Create summaries'],
    },
    {
      id: 2,
      name: 'Task Automation Agent',
      description: 'Illustrative example: automates tasks and interacts with external services.',
      url: 'https://automation.example.com',
      risk: 'Medium',
      status: 'Under review',
      permissions: ['Read web pages', 'Call external services', 'Update records'],
    },
    {
      id: 3,
      name: 'Payment Workflow Agent',
      description: 'Illustrative example: requests access to payment workflows.',
      url: 'https://payments.example.com',
      risk: 'High',
      status: 'Blocked',
      permissions: ['Read account data', 'Initiate payments'],
    },
  ]);

  // USER CONTROL CENTER

  readonly approvals = signal<Approval[]>([
    {
      id: 101,
      agent: 'Task Automation Agent',
      action: 'Update an external record',
      detail: 'A simulated request to modify a record in an external service.',
      risk: 'Medium',
      status: 'Pending',
      purpose: 'Update an existing customer record.',
      consequence: 'Information in an external service may be changed.',
      requestedPermissions: ['Read record', 'Modify record'],
    },
    {
      id: 102,
      agent: 'Payment Workflow Agent',
      action: 'Initiate a payment',
      detail: 'A simulated request for a potentially irreversible financial action.',
      risk: 'High',
      status: 'Pending',
      purpose: 'Request authorization for a payment workflow.',
      consequence: 'A financial transaction could be initiated.',
      requestedPermissions: ['Read account data', 'Initiate payment'],
    },
  ]);

  // COMMUNICATION CENTER
  // These are local demo messages, not actual agent-to-agent transport.

  readonly messageRecipient = signal('Research Assistant');
  readonly messageType = signal<'Request' | 'Response' | 'Handoff'>('Request');
  readonly messageContent = signal('');

  readonly communicationMessages = signal<CommunicationMessage[]>([
    {
      id: 1,
      from: 'Research Assistant',
      to: 'Task Automation Agent',
      type: 'Request',
      content: 'Please review the available research summary.',
      status: 'Simulated',
      time: '12 min ago',
    },
    {
      id: 2,
      from: 'Task Automation Agent',
      to: 'Research Assistant',
      type: 'Response',
      content: 'The sample review has been completed.',
      status: 'Simulated',
      time: '10 min ago',
    },
  ]);

  readonly communicationAgentNames = computed(() => [
    ...new Set([
      ...this.agents().map((agent) => agent.name),
      ...this.discoveredNetworks().flatMap((network) => network.tools),
    ]),
  ]);

  readonly messageCount = computed(
    () => this.communicationMessages().length,
  );

  // COLLABORATION HUB
  // Tasks and delegation are simulated local demo records.

  readonly collaborationTitle = signal('');
  readonly collaborationDescription = signal('');
  readonly selectedCollaborationAgents = signal<number[]>([1, 2]);

  readonly collaborationTasks = signal<CollaborationTask[]>([
    {
      id: 501,
      title: 'Research and review task',
      description: 'Illustrative multi-agent task for demonstrating delegation.',
      status: 'In progress',
      agents: ['Research Assistant', 'Task Automation Agent'],
      subtasks: [
        {
          id: 1,
          agent: 'Research Assistant',
          description: 'Collect and summarize the available information.',
          status: 'Completed',
          result: 'Sample research summary prepared.',
        },
        {
          id: 2,
          agent: 'Task Automation Agent',
          description: 'Review the summary and prepare the next step.',
          status: 'In progress',
          result: 'Waiting for simulated review.',
        },
      ],
      createdAt: 'Today',
    },
  ]);

  readonly collaborationTaskCount = computed(
    () => this.collaborationTasks().length,
  );

  readonly activeCollaborationCount = computed(
    () =>
      this.collaborationTasks().filter(
        (task) => task.status === 'In progress',
      ).length,
  );

  // AUDIT ACTIVITY

  readonly activity = signal([
    {
      time: 'Just now',
      agent: 'Payment Workflow Agent',
      event: 'Approval requested',
      result: 'Simulated request',
    },
    {
      time: '12 min ago',
      agent: 'Research Assistant',
      event: 'Discovery record loaded',
      result: 'Simulated data',
    },
    {
      time: '28 min ago',
      agent: 'Task Automation Agent',
      event: 'Permission review opened',
      result: 'Simulated review',
    },
  ]);

  // COMPUTED VALUES

  readonly filteredAgents = computed(() => {
    const query = this.searchText().trim().toLowerCase();

    if (!query) return this.agents();

    return this.agents().filter((agent) =>
      `${agent.name} ${agent.description} ${agent.risk} ${agent.status}`
        .toLowerCase()
        .includes(query),
    );
  });

  readonly pendingCount = computed(
    () => this.approvals().filter((item) => item.status === 'Pending').length,
  );

  readonly lowCount = computed(
    () => this.agents().filter((agent) => agent.risk === 'Low').length,
  );

  readonly mediumCount = computed(
    () => this.agents().filter((agent) => agent.risk === 'Medium').length,
  );

  readonly highCount = computed(
    () => this.agents().filter((agent) => agent.risk === 'High').length,
  );

  readonly analyzedActionCount = computed(() =>
    this.discoveredNetworks().reduce(
      (total, network) => total + network.websiteActions.length,
      0,
    ),
  );

  readonly lowActionCount = computed(() =>
    this.discoveredNetworks().reduce(
      (total, network) =>
        total + network.websiteActions.filter((action) => action.risk === 'Low').length,
      0,
    ),
  );

  readonly mediumActionCount = computed(() =>
    this.discoveredNetworks().reduce(
      (total, network) =>
        total + network.websiteActions.filter((action) => action.risk === 'Medium').length,
      0,
    ),
  );

  readonly highActionCount = computed(() =>
    this.discoveredNetworks().reduce(
      (total, network) =>
        total + network.websiteActions.filter((action) => action.risk === 'High').length,
      0,
    ),
  );

  readonly reviewActionCount = computed(() =>
    this.discoveredNetworks().reduce(
      (total, network) =>
        total + network.websiteActions.filter((action) => action.risk === 'Needs review').length,
      0,
    ),
  );

  // NAVIGATION

  setView(view: View): void {
    this.activeView.set(view);
    this.selectedAgent.set(null);
  }

  updateSearch(event: Event): void {
    this.searchText.set((event.target as HTMLInputElement).value);
  }

  updateDiscoveryUrl(event: Event): void {
    this.discoveryUrl.set((event.target as HTMLInputElement).value);
    this.discoveryMessage.set('');
    this.discoveryConsentRequested.set(false);
    this.clearDiscoveryResults();
  }

  inspectAgent(agent: Agent): void {
    this.selectedAgent.set(agent);
  }

  closeInspection(): void {
    this.selectedAgent.set(null);
  }

  // USER CONTROL CENTER ACTIONS

  decideApproval(
    id: number,
    decision: 'Approved' | 'Rejected' | 'Held' | 'Changes requested',
  ): void {
    this.approvals.update((items) =>
      items.map((item) =>
        item.id === id
          ? { ...item, status: decision }
          : item,
      ),
    );

    const item = this.approvals().find(
      (entry) => entry.id === id,
    );

    if (item) {
      this.activity.update((events) => [
        {
          time: 'Just now',
          agent: item.agent,
          event: `Demo approval ${decision.toLowerCase()}`,
          result: 'Local demo decision only; no external action executed',
        },
        ...events,
      ]);
    }
  }

  revokeApproval(id: number): void {
    const item = this.approvals().find(
      (entry) => entry.id === id,
    );

    if (!item || item.status !== 'Approved') return;

    this.approvals.update((items) =>
      items.map((entry) =>
        entry.id === id
          ? { ...entry, status: 'Revoked' }
          : entry,
      ),
    );

    this.activity.update((events) => [
      {
        time: 'Just now',
        agent: item.agent,
        event: 'Demo approval revoked',
        result: 'Local demo record updated; no external permission was revoked',
      },
      ...events,
    ]);
  }

  // COMMUNICATION CENTER ACTIONS

  updateMessageRecipient(event: Event): void {
    this.messageRecipient.set(
      (event.target as HTMLSelectElement).value,
    );
  }

  updateMessageType(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;

    if (
      value === 'Request' ||
      value === 'Response' ||
      value === 'Handoff'
    ) {
      this.messageType.set(value);
    }
  }

  updateMessageContent(event: Event): void {
    this.messageContent.set(
      (event.target as HTMLTextAreaElement).value,
    );
  }

  sendDemoMessage(): void {
    const content = this.messageContent().trim();
    const recipient = this.messageRecipient();

    if (!content || !recipient) return;

    const message: CommunicationMessage = {
      id: Date.now(),
      from: 'User',
      to: recipient,
      type: this.messageType(),
      content,
      status: 'Simulated',
      time: 'Just now',
    };

    this.communicationMessages.update((messages) => [
      message,
      ...messages,
    ]);

    this.activity.update((events) => [
      {
        time: 'Just now',
        agent: recipient,
        event: 'Demo message created',
        result: 'Local simulation only; no external message sent',
      },
      ...events,
    ]);

    this.messageContent.set('');
  }

  // COLLABORATION HUB ACTIONS

  updateCollaborationTitle(event: Event): void {
    this.collaborationTitle.set(
      (event.target as HTMLInputElement).value,
    );
  }

  updateCollaborationDescription(event: Event): void {
    this.collaborationDescription.set(
      (event.target as HTMLTextAreaElement).value,
    );
  }

  toggleCollaborationAgent(id: number, checked: boolean): void {
    this.selectedCollaborationAgents.update((ids) => {
      if (checked) {
        return ids.includes(id) ? ids : [...ids, id];
      }

      return ids.filter((agentId) => agentId !== id);
    });
  }

  createCollaborationTask(): void {
    const title = this.collaborationTitle().trim();
    const description = this.collaborationDescription().trim();

    const selectedAgents = this.agents().filter((agent) =>
      this.selectedCollaborationAgents().includes(agent.id),
    );

    if (!title || selectedAgents.length === 0) return;

    const subtasks: CollaborationSubtask[] = selectedAgents.map(
      (agent, index) => ({
        id: index + 1,
        agent: agent.name,
        description: `Assigned contribution for: ${title}`,
        status: 'Assigned',
        result: 'Awaiting simulated agent progress.',
      }),
    );

    const task: CollaborationTask = {
      id: Date.now(),
      title,
      description,
      status: 'Created',
      agents: selectedAgents.map((agent) => agent.name),
      subtasks,
      createdAt: 'Just now',
    };

    this.collaborationTasks.update((tasks) => [
      task,
      ...tasks,
    ]);

    this.activity.update((events) => [
      {
        time: 'Just now',
        agent: 'Collaboration Hub',
        event: 'Demo collaboration task created',
        result: `${selectedAgents.length} agent(s) assigned locally`,
      },
      ...events,
    ]);

    this.collaborationTitle.set('');
    this.collaborationDescription.set('');
  }

  updateSubtaskStatus(
    taskId: number,
    subtaskId: number,
    status: 'Assigned' | 'In progress' | 'Completed',
  ): void {
    this.collaborationTasks.update((tasks) =>
      tasks.map((task) => {
        if (task.id !== taskId) return task;

        const updatedSubtasks = task.subtasks.map((subtask) =>
          subtask.id === subtaskId
            ? {
                ...subtask,
                status,
                result:
                  status === 'Completed'
                    ? 'Simulated contribution marked as completed.'
                    : status === 'In progress'
                      ? 'Simulated contribution is in progress.'
                      : 'Awaiting simulated agent progress.',
              }
            : subtask,
        );

        const allCompleted = updatedSubtasks.every(
          (subtask) => subtask.status === 'Completed',
        );

        const anyStarted = updatedSubtasks.some(
          (subtask) => subtask.status !== 'Assigned',
        );

        return {
          ...task,
          subtasks: updatedSubtasks,
          status: allCompleted
            ? 'Completed'
            : anyStarted
              ? 'In progress'
              : 'Created',
        };
      }),
    );

    this.activity.update((events) => [
      {
        time: 'Just now',
        agent: 'Collaboration Hub',
        event: `Demo subtask marked ${status.toLowerCase()}`,
        result: 'Local collaboration record updated',
      },
      ...events,
    ]);
  }

  // DISCOVERY

  private clearDiscoveryResults(): void {
    this.discoveredBrand.set('');
    this.discoveredNetworks.set([]);
    this.discoveredManifestUrl.set('');
  }

  private validateWebsiteUrl(value: string): URL | null {
    try {
      const parsed = new URL(value);
      const hostname = parsed.hostname.toLowerCase();

      const isLocalhost =
        hostname === 'localhost' ||
        hostname === '127.0.0.1' ||
        hostname === '[::1]';

      if (
        parsed.protocol !== 'https:' &&
        !(parsed.protocol === 'http:' && isLocalhost)
      ) {
        this.discoveryMessage.set(
          'Only HTTPS public websites or HTTP localhost addresses are accepted.',
        );
        return null;
      }

      if (parsed.username || parsed.password) {
        this.discoveryMessage.set(
          'Website URLs must not contain usernames or passwords.',
        );
        return null;
      }

      if (
        !isLocalhost &&
        (
          hostname.endsWith('.localhost') ||
          hostname.endsWith('.local') ||
          hostname.startsWith('10.') ||
          hostname.startsWith('192.168.') ||
          /^172\.(1[6-9]|2[0-9]|3[01])\./.test(hostname) ||
          hostname === '0.0.0.0'
        )
      ) {
        this.discoveryMessage.set(
          'Local and private development addresses are not accepted for public discovery.',
        );
        return null;
      }

      parsed.search = '';
      parsed.hash = '';

      return parsed;
    } catch {
      this.discoveryMessage.set(
        'Enter a valid website URL, for example https://example.com.',
      );
      return null;
    }
  }

  startDiscovery(): void {
    this.discoveryMessage.set('');
    this.discoveryConsentRequested.set(false);
    this.clearDiscoveryResults();

    const value = this.discoveryUrl().trim();

    if (!value) {
      this.discoveryMessage.set('Enter a website URL to continue.');
      return;
    }

    const parsed = this.validateWebsiteUrl(value);

    if (!parsed) return;

    this.discoveryConsentRequested.set(true);
    this.discoveryMessage.set(
      'Review the website address below. No request has been sent yet.',
    );
  }

  cancelDiscovery(): void {
    this.discoveryConsentRequested.set(false);
    this.discoveryMessage.set(
      'Discovery cancelled. The external website was not contacted.',
    );
  }

  private async fetchJsonArtifact(
    url: string,
    label: string,
  ): Promise<unknown> {
    const response = await fetch(url, {
      method: 'GET',
      mode: 'cors',
      credentials: 'omit',
      cache: 'no-store',
      redirect: 'error',
      headers: {
        Accept: 'application/json',
      },
      signal: AbortSignal.timeout(10000),
    });

    if (response.status === 404) {
      throw new Error(`${label} was not found (HTTP 404).`);
    }

    if (!response.ok) {
      throw new Error(`${label} returned HTTP ${response.status}.`);
    }

    const contentType = response.headers.get('content-type') || '';

    if (contentType && !contentType.toLowerCase().includes('json')) {
      throw new Error(`${label} did not return a JSON content type.`);
    }

    const responseText = await response.text();

    if (responseText.length > 1024 * 1024) {
      throw new Error(`${label} exceeds the 1 MB discovery limit.`);
    }

    try {
      return JSON.parse(responseText) as unknown;
    } catch {
      throw new Error(`${label} contains invalid JSON.`);
    }
  }

  private isValidManifest(value: unknown): value is AgentManifest {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
      return false;
    }

    const manifest = value as Record<string, unknown>;

    if (
      manifest['brand'] !== undefined &&
      typeof manifest['brand'] !== 'string'
    ) {
      return false;
    }

    if (
      !Array.isArray(manifest['networks']) ||
      manifest['networks'].length === 0 ||
      manifest['networks'].length > 20
    ) {
      return false;
    }

    const names = new Set<string>();

    for (const network of manifest['networks']) {
      if (!network || typeof network !== 'object' || Array.isArray(network)) {
        return false;
      }

      const item = network as Record<string, unknown>;

      if (
        typeof item['name'] !== 'string' ||
        !item['name'].trim() ||
        typeof item['front_man'] !== 'string' ||
        !item['front_man'].trim() ||
        typeof item['hocon'] !== 'string' ||
        !item['hocon'].trim()
      ) {
        return false;
      }

      if (names.has(item['name'])) {
        return false;
      }

      names.add(item['name']);
    }

    return true;
  }

  private isValidNetworkDefinition(
    value: unknown,
  ): value is NetworkDefinition {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
      return false;
    }

    const definition = value as Record<string, unknown>;

    if (
      !Array.isArray(definition['tools']) ||
      definition['tools'].length === 0 ||
      definition['tools'].length > 100
    ) {
      return false;
    }

    const names = new Set<string>();

    for (const tool of definition['tools']) {
      if (!tool || typeof tool !== 'object' || Array.isArray(tool)) {
        return false;
      }

      const item = tool as Record<string, unknown>;

      if (
        typeof item['name'] !== 'string' ||
        !item['name'].trim() ||
        names.has(item['name'])
      ) {
        return false;
      }

      names.add(item['name']);

      const fn = item['function'];

      const hasAgentFunction =
        !!fn &&
        typeof fn === 'object' &&
        !Array.isArray(fn) &&
        typeof (fn as Record<string, unknown>)['description'] === 'string' &&
        !!((fn as Record<string, unknown>)['description'] as string).trim();

      const hasToolbox =
        typeof item['toolbox'] === 'string' &&
        !!item['toolbox'].trim();

      if (!hasAgentFunction && !hasToolbox) {
        return false;
      }

      if (
        item['tools'] !== undefined &&
        (
          !Array.isArray(item['tools']) ||
          !item['tools'].every((name: unknown) => typeof name === 'string')
        )
      ) {
        return false;
      }

      if (
        item['description'] !== undefined &&
        typeof item['description'] !== 'string'
      ) {
        return false;
      }
    }

    const metadata = definition['metadata'];

    if (
      metadata !== undefined &&
      (!metadata || typeof metadata !== 'object' || Array.isArray(metadata))
    ) {
      return false;
    }

    if (metadata !== undefined) {
      const metadataObject = metadata as Record<string, unknown>;

      if (
        metadataObject['description'] !== undefined &&
        typeof metadataObject['description'] !== 'string'
      ) {
        return false;
      }

      if (
        metadataObject['sample_queries'] !== undefined &&
        (
          !Array.isArray(metadataObject['sample_queries']) ||
          !metadataObject['sample_queries'].every(
            (query: unknown) => typeof query === 'string',
          )
        )
      ) {
        return false;
      }
    }

    return true;
  }

  private resolveNetworkUrl(hocon: string, baseUrl: URL): URL {
    let resolved: URL;

    try {
      resolved = new URL(hocon, baseUrl);
    } catch {
      throw new Error(
        'A network definition contains an invalid HOCON URL.',
      );
    }

    const isLocalhost =
      baseUrl.hostname === 'localhost' ||
      baseUrl.hostname === '127.0.0.1' ||
      baseUrl.hostname === '[::1]';

    const allowedProtocol =
      resolved.protocol === 'https:' ||
      (isLocalhost && resolved.protocol === 'http:');

    if (
      !allowedProtocol ||
      resolved.username ||
      resolved.password
    ) {
      throw new Error(
        'A network definition uses an unsupported or unsafe URL.',
      );
    }

    if (resolved.origin !== baseUrl.origin) {
      throw new Error(
        'A network definition points to another website. Separate consent is required.',
      );
    }

    return resolved;
  }

  private describeCapability(tool: NetworkTool): string {
    const functionDescription = tool.function?.description?.trim();

    if (functionDescription) {
      return functionDescription;
    }

    const publishedDescription = tool.description?.trim();

    if (publishedDescription) {
      return publishedDescription;
    }

    if (tool.toolbox) {
      return `Published toolbox: ${tool.toolbox}. No separate description was provided.`;
    }

    return 'No description published.';
  }

  // RULE-BASED CAPABILITY RISK ANALYZER

  private analyzeCapability(tool: NetworkTool): {
    risk: RiskLevel;
    category: string;
    reason: string;
    recommendation: string;
    hasPublishedDescription: boolean;
  } {
    const name = tool.name.toLowerCase();

    const description = (
      tool.function?.description ||
      tool.description ||
      ''
    ).toLowerCase();

    const hasPublishedDescription = !!description.trim();

    const combined = `${name} ${description}`
      .replace(/[_-]+/g, ' ')
      .toLowerCase();

    const evidenceNote = hasPublishedDescription
      ? 'Assessment uses the published action name and description.'
      : 'Assessment uses the action name only because no separate description was published.';

    // HIGH RISK

    if (
      /\b(cancel|delete|remove|payment|pay|transfer|purchase|checkout|refund)\b/.test(combined) ||
      /\bplace\s+booking\b/.test(combined) ||
      /\bsubmit\s+order\b/.test(combined) ||
      /\bsend\s+money\b/.test(combined)
    ) {
      return {
        risk: 'High',
        category: 'Sensitive or irreversible action',
        reason: `This action may cancel, remove, or perform a consequential operation. ${evidenceNote}`,
        recommendation: 'Require explicit human approval. Verify the exact action details before execution.',
        hasPublishedDescription,
      };
    }

    // MEDIUM RISK

    if (
      /\b(update|modify|edit|write|create|fill|save|submit|book|booking|change|register|upload)\b/.test(combined) ||
      /\blook\s+up\s+booking\b/.test(combined) ||
      /\bbooking\s+details\b/.test(combined) ||
      /\bpersonal\s+data\b/.test(combined) ||
      /\bcustomer\s+data\b/.test(combined) ||
      /\baccount\s+data\b/.test(combined) ||
      /\bprivate\s+data\b/.test(combined)
    ) {
      const isSensitiveRead =
        /\blook\s+up\s+booking\b|\bbooking\s+details\b|\bpersonal\s+data\b|\bcustomer\s+data\b|\baccount\s+data\b|\bprivate\s+data\b/.test(combined);

      return {
        risk: 'Medium',
        category: isSensitiveRead
          ? 'Potentially sensitive information'
          : 'Data modification or booking',
        reason: isSensitiveRead
          ? `This action may retrieve booking or other user-specific information. ${evidenceNote}`
          : `This action may modify information, submit data, or manage a booking. ${evidenceNote}`,
        recommendation: isSensitiveRead
          ? 'Review what personal information is returned and whether access is appropriately restricted.'
          : 'Review the inputs and destination. Require confirmation before making external changes.',
        hasPublishedDescription,
      };
    }

    // LOW RISK

    if (
      /\b(get|read|search|find|list|view|retrieve|fetch|quote|check|inspect|policy|policies)\b/.test(combined)
    ) {
      return {
        risk: 'Low',
        category: 'Information retrieval',
        reason: `This action appears primarily intended to retrieve or inspect information. ${evidenceNote}`,
        recommendation: 'Check the requested information and verify that the action does not also perform hidden state changes.',
        hasPublishedDescription,
      };
    }

    // NEEDS MANUAL REVIEW

    return {
      risk: 'Needs review',
      category: 'Unclassified capability',
      reason: `The available declaration does not clearly explain the action. ${evidenceNote}`,
      recommendation: 'Review the action documentation, inputs, outputs, and possible side effects before trusting it.',
      hasPublishedDescription,
    };
  }

  private createAnalyzedCapability(
    tool: NetworkTool,
  ): DiscoveredCapability {
    const analysis = this.analyzeCapability(tool);

    return {
      name: tool.name,
      description: this.describeCapability(tool),
      toolbox: tool.toolbox,
      ...analysis,
    };
  }

  async confirmDiscovery(): Promise<void> {
    if (
      !this.discoveryConsentRequested() ||
      this.discoveryLoading()
    ) {
      return;
    }

    const parsed = this.validateWebsiteUrl(
      this.discoveryUrl().trim(),
    );

    if (!parsed) {
      this.discoveryConsentRequested.set(false);
      return;
    }

    this.discoveryConsentRequested.set(false);
    this.discoveryLoading.set(true);
    this.clearDiscoveryResults();

    this.discoveryMessage.set(
      'Retrieving the published manifest and network definitions...',
    );

    const baseUrl = new URL(parsed.href);

    if (!baseUrl.pathname.endsWith('/')) {
      baseUrl.pathname += '/';
    }

    const manifestUrl = new URL(
      'agent-manifest.json',
      baseUrl,
    ).href;

    try {
      const rawManifest = await this.fetchJsonArtifact(
        manifestUrl,
        'Agent manifest',
      );

      if (!this.isValidManifest(rawManifest)) {
        throw new Error(
          'The manifest does not match the required Agentic Web network structure. Each network must declare name, front_man and hocon.',
        );
      }

      const discovered: DiscoveredNetwork[] = [];

      for (const entry of rawManifest.networks) {
        const definitionUrl = this.resolveNetworkUrl(
          entry.hocon,
          baseUrl,
        );

        const rawDefinition = await this.fetchJsonArtifact(
          definitionUrl.href,
          `Network definition "${entry.name}"`,
        );

        if (!this.isValidNetworkDefinition(rawDefinition)) {
          throw new Error(
            `Network "${entry.name}" has an invalid or unsupported network definition.`,
          );
        }

        const networkAgents = rawDefinition.tools
          .filter((tool) => !!tool.function?.description?.trim())
          .map((tool) => this.createAnalyzedCapability(tool));

        const websiteActions = rawDefinition.tools
          .filter((tool) => !!tool.toolbox)
          .map((tool) => this.createAnalyzedCapability(tool));

        const declaredNames = rawDefinition.tools.map(
          (tool) => tool.name,
        );

        if (!declaredNames.includes(entry.front_man)) {
          throw new Error(
            `Network "${entry.name}" refers to a front agent that is not present in its network definition.`,
          );
        }

        const frontAgent = networkAgents.find(
          (agent) => agent.name === entry.front_man,
        );

        const metadataDescription =
          rawDefinition.metadata?.description;

        discovered.push({
          name: entry.name,
          description:
            typeof metadataDescription === 'string'
              ? metadataDescription
              : frontAgent?.description || 'No description published.',
          frontMan: entry.front_man,
          tags: [],
          sampleQueries:
            rawDefinition.metadata?.sample_queries ?? [],
          tools: declaredNames,
          networkAgents,
          websiteActions,
        });
      }

      this.discoveredBrand.set(
        rawManifest.brand || parsed.hostname,
      );

      this.discoveredNetworks.set(discovered);
      this.discoveredManifestUrl.set(manifestUrl);

      const actionCount = discovered.reduce(
        (total, network) => total + network.websiteActions.length,
        0,
      );

      this.discoveryMessage.set(
        `Manifest retrieved. ${discovered.length} network(s) passed basic structural checks. ${actionCount} website action(s) received preliminary rule-based risk indicators. This is not a security certification or full official schema validation.`,
      );

      this.activity.update((events) => [
        {
          time: 'Just now',
          agent: rawManifest.brand || parsed.hostname,
          event: 'Agent network discovered and analyzed',
          result: `${discovered.length} network(s); ${actionCount} actions analyzed`,
        },
        ...events,
      ]);
    } catch (error) {
      if (
        error instanceof DOMException &&
        error.name === 'TimeoutError'
      ) {
        this.discoveryMessage.set(
          'The discovery request timed out. The website did not respond within 10 seconds.',
        );
      } else if (error instanceof Error && error.message) {
        this.discoveryMessage.set(error.message);
      } else {
        this.discoveryMessage.set(
          'The browser could not read the public artifacts. This may be caused by CORS restrictions, an unreachable website, a network error, or a blocked redirect. No browser security restriction was bypassed.',
        );
      }
    } finally {
      this.discoveryLoading.set(false);
    }
  }

  // RISK LABEL STYLING

  getRiskClass(risk: string): string {
    return risk.toLowerCase().replace(/\s+/g, '-');
  }
}
