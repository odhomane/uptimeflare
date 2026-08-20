import { MaintenanceConfig, PageConfig, WorkerConfig } from './types/config'

const pageConfig: PageConfig = {
  // Title for your status page
  title: "🌌 Omkar Dhomane's AI Infrastructure Fleet Status",
  // Links shown at the header of your status page
  links: [
    { link: 'https://github.com/odhomane', label: 'GitHub' },
    { link: 'mailto:omkardhomane@gmail.com', label: 'Owner (Omkar)' },
    { link: 'mailto:odhomane@gmail.com', label: 'Operations' },
    { link: 'mailto:agentwebhook@gmail.com', label: 'Alerts Webhook', highlight: true },
  ],
}

const workerConfig: WorkerConfig = {
  // Define all fleet monitors here
  monitors: [
    // --- ⚖️ Core AI Routing & Gateways ---
    {
      id: 'codex_lb',
      name: '⚖️ Codex-LB (ChatGPT Load Balancer & Proxy)',
      method: 'GET',
      target: 'https://codex.dhomane.com',
      tooltip: 'Quota-weighted ChatGPT load balancer & OpenAI API proxy on UBUNTU-OCI-2',
      statusPageLink: 'https://codex.dhomane.com',
      expectedCodes: [200, 302],
      timeout: 10000,
    },
    {
      id: 'openchamber',
      name: '🔬 OpenChamber (AI Coding Workspace)',
      method: 'GET',
      target: 'https://openchamber.dhomane.com',
      tooltip: 'OpenChamber agent workspace on UBUNTU-OCI-2',
      statusPageLink: 'https://openchamber.dhomane.com',
      expectedCodes: [200],
      timeout: 10000,
    },
    {
      id: 'litellm_gateway',
      name: '⚡ LiteLLM Master Gateway',
      method: 'GET',
      target: 'https://litellm.dhomane.com/health',
      tooltip: 'Central LLM proxy and 4x model group load balancer on UBUNTU-OCI-3',
      statusPageLink: 'https://litellm.dhomane.com',
      expectedCodes: [200],
      timeout: 10000,
    },
    {
      id: 'librechat_portal',
      name: '💬 LibreChat AI Portal',
      method: 'GET',
      target: 'https://librechat.dhomane.com',
      tooltip: 'Multi-model chat interface with model auto-discovery on UBUNTU-OCI-3',
      statusPageLink: 'https://librechat.dhomane.com',
      expectedCodes: [200, 302],
      timeout: 10000,
    },
    {
      id: 'bifrost_gateway',
      name: '🌉 Bifrost AI Gateway',
      method: 'GET',
      target: 'https://bifrost.dhomane.com',
      tooltip: 'High-speed AI gateway and rate-limiting proxy on RHEL-OCI-4',
      statusPageLink: 'https://bifrost.dhomane.com',
      expectedCodes: [200, 404],
      timeout: 10000,
    },

    // --- 🧠 AI Memory & Knowledge Graphs ---
    {
      id: 'hindsight_memory',
      name: '🧠 Hindsight Long-Term Memory',
      method: 'GET',
      target: 'https://hindsight.dhomane.com',
      tooltip: 'Persistent reasoning memory & mental model engine on RHEL-OCI-4',
      statusPageLink: 'https://hindsight.dhomane.com',
      expectedCodes: [200, 302],
      timeout: 10000,
    },
    {
      id: 'recallium_memory',
      name: '📚 Recallium Hierarchical Memory',
      method: 'GET',
      target: 'https://recallium.dhomane.com',
      tooltip: 'Structured task, thought, and project relationship memory on RHEL-OCI-4',
      statusPageLink: 'https://recallium.dhomane.com',
      expectedCodes: [200, 302],
      timeout: 10000,
    },
    {
      id: 'supabase_vector',
      name: '🗄️ Supabase Vector Backend',
      method: 'GET',
      target: 'https://supabase.dhomane.com',
      tooltip: 'Self-hosted Supabase with PostgreSQL 15 & pgvector on RHEL-OCI-1',
      statusPageLink: 'https://supabase.dhomane.com',
      expectedCodes: [200, 404],
      timeout: 10000,
    },

    // --- 📊 Observability & Monitoring ---
    {
      id: 'beszel_hub',
      name: '📈 Beszel Infrastructure Hub',
      method: 'GET',
      target: 'https://beszel.dhomane.com',
      tooltip: 'Lightweight server monitoring and metric collector on RHEL-OCI-1',
      statusPageLink: 'https://beszel.dhomane.com',
      expectedCodes: [200],
      timeout: 10000,
    },
    {
      id: 'uptime_kuma',
      name: '🦭 Uptime Kuma (Docker CasaOS)',
      method: 'GET',
      target: 'https://uptime.dhomane.com',
      tooltip: 'Self-hosted Uptime Kuma instance on UBUNTU-OCI-2',
      statusPageLink: 'https://uptime.dhomane.com',
      expectedCodes: [200, 302],
      timeout: 10000,
    },
    {
      id: 'langfuse_observability',
      name: '🔍 Langfuse LLM Observability',
      method: 'GET',
      target: 'https://langfuse.dhomane.com',
      tooltip: 'Production LLM tracing & prompt management on UBUNTU-OCI-3',
      statusPageLink: 'https://langfuse.dhomane.com',
      expectedCodes: [200, 302],
      timeout: 10000,
    },
    {
      id: 'grafana_k8s',
      name: '📊 Grafana Observability (K8s)',
      method: 'GET',
      target: 'https://grafana.dhomane.com',
      tooltip: 'Prometheus & Grafana Kubernetes cluster monitoring on RHEL-OCI-4',
      statusPageLink: 'https://grafana.dhomane.com',
      expectedCodes: [200, 302],
      timeout: 10000,
    },

    // --- 🛠️ Developer Platforms & MCP Tools ---
    {
      id: 'dokploy_paas',
      name: '📦 Dokploy PaaS Engine',
      method: 'GET',
      target: 'https://dokploy.dhomane.com',
      tooltip: 'Dokploy deployment platform on UBUNTU-OCI-2',
      statusPageLink: 'https://dokploy.dhomane.com',
      expectedCodes: [200, 302],
      timeout: 10000,
    },
    {
      id: 'toolhive_platform',
      name: '🐝 ToolHive MCP Platform',
      method: 'GET',
      target: 'https://toolhive-ui.dhomane.com',
      tooltip: 'Centralized MCP Server manager on RHEL-OCI-1',
      statusPageLink: 'https://toolhive-ui.dhomane.com',
      expectedCodes: [200, 302],
      timeout: 10000,
    },
    {
      id: 'nodeterm_canvas',
      name: '🖥️ NodeTerm Web Canvas',
      method: 'GET',
      target: 'https://nodeterm.dhomane.com',
      tooltip: 'Multi-pane remote agent terminal canvas on RHEL-OCI-1',
      statusPageLink: 'https://nodeterm.dhomane.com',
      expectedCodes: [200, 302],
      timeout: 10000,
    },
    {
      id: 'langflow_visual',
      name: '🎨 Langflow Multi-Agent Studio',
      method: 'GET',
      target: 'https://langflow.dhomane.com',
      tooltip: 'Visual agent and RAG pipeline designer on UBUNTU-OCI-3',
      statusPageLink: 'https://langflow.dhomane.com',
      expectedCodes: [200, 302],
      timeout: 10000,
    },
    {
      id: 'openclaw_swarm',
      name: '🐾 OpenClaw Distributed Crawler',
      method: 'GET',
      target: 'https://openclaw.dhomane.com',
      tooltip: 'Distributed web scraping and document pipeline on UBUNTU-OCI-3',
      statusPageLink: 'https://openclaw.dhomane.com',
      expectedCodes: [200, 302],
      timeout: 10000,
    },
    {
      id: 'n8n_workflows',
      name: '⚡ n8n AI Workflow Engine',
      method: 'GET',
      target: 'https://n8n.dhomane.com',
      tooltip: 'n8n AI agent workflows on UBUNTU-OCI-2',
      statusPageLink: 'https://n8n.dhomane.com',
      expectedCodes: [200, 302],
      timeout: 10000,
    },

    // --- 🍓 Homelab & Media ---
    {
      id: 'homelab_dashboard',
      name: '🏠 Raspberry Pi Homelab Dashboard',
      method: 'GET',
      target: 'https://homelab.dhomane.com',
      tooltip: 'Homelab portal on Raspberry Pi 4',
      statusPageLink: 'https://homelab.dhomane.com',
      expectedCodes: [200, 302],
      timeout: 10000,
    },
    {
      id: 'jellyfin_media',
      name: '🎬 Jellyfin Media Server',
      method: 'GET',
      target: 'https://jellyfin.dhomane.com',
      tooltip: 'Media streaming server on Raspberry Pi 4',
      statusPageLink: 'https://jellyfin.dhomane.com',
      expectedCodes: [200, 302],
      timeout: 10000,
    },
  ],

  // Notification settings
  notification: {
    // Webhook configuration for alerts
    webhook: {
      url: 'https://apprise.dhomane.com/notify',
      method: 'POST',
      payloadType: 'json',
      payload: {
        urls: 'mailto://agentwebhook@gmail.com,omkardhomane@gmail.com,odhomane@gmail.com',
        title: '🚨 [UptimeFlare] Service Outage Detected',
        body: '$MSG',
      },
      timeout: 10000,
    },
    timeZone: 'Asia/Kolkata',
    gracePeriod: 2,
  },
}

const maintenances: MaintenanceConfig[] = []

export { maintenances, pageConfig, workerConfig }

