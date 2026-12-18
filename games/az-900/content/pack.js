/* Content pack: Microsoft Azure Fundamentals (AZ-900).
 * All content here is original practice material written for this game.
 * Verify details against Microsoft Learn: the exam is updated regularly. */
window.CONTENT = {
  meta: {
    exam: 'Microsoft Azure Fundamentals AZ-900',
    title: 'AZ-900 Arcade',
    brand: ['AZ-900', 'Arcade'],
    bankUrl: 'content/bank.json',
    storageKey: 'az900.v1',
    topicWord: 'domains',
    matchMono: false,
    games: ['quest', 'scenario', 'sorter', 'build', 'blitz', 'match']
  },
  topics: [
    { id: 1, name: 'Cloud concepts', long: 'Domain 1 \u00b7 about 25-30% of the exam' },
    { id: 2, name: 'Architecture & services', long: 'Domain 2 \u00b7 about 35-40% of the exam' },
    { id: 3, name: 'Management & governance', long: 'Domain 3 \u00b7 about 30-35% of the exam' }
  ],
  typed: [
    { t: 1, q: 'Type the cloud model where the provider manages the OS and runtime and you manage only your application (abbreviation).', ok: ['PaaS', 'Platform as a Service', 'platform as a service'], why: 'PaaS sits between IaaS and SaaS.' },
    { t: 1, q: 'Type the abbreviation for the cloud model where you rent virtual machines and manage the OS.', ok: ['IaaS', 'Infrastructure as a Service'], why: 'IaaS gives the most control of the three.' },
    { t: 1, q: 'Type the abbreviation for the cloud model where you simply use finished software such as Microsoft 365.', ok: ['SaaS', 'Software as a Service'], why: 'The provider manages nearly everything.' },
    { t: 1, q: 'Type the two words for the ability to add or remove resources to meet demand, automatically.', ok: ['elasticity', 'Elasticity', 'scalability', 'autoscale', 'autoscaling'], why: 'Azure autoscale adjusts capacity to load.' },
    { t: 2, q: 'Type the name of the Azure service that runs virtual machines in a group that scales automatically (two words and an abbreviation).', ok: ['Virtual Machine Scale Sets', 'VM Scale Sets', 'Scale Sets', 'VMSS', 'virtual machine scale set'], why: 'Scale sets manage identical VMs as a group.' },
    { t: 2, q: 'Type the name of the Azure object storage service for unstructured data.', ok: ['Blob Storage', 'Azure Blob Storage', 'Blob', 'blob'], why: 'Blobs hold unstructured data such as images and backups.' },
    { t: 2, q: 'Type the name of the Azure serverless compute service that runs event-triggered code.', ok: ['Azure Functions', 'Functions', 'functions'], why: 'Functions are billed per execution.' },
    { t: 2, q: 'Type the name of the Azure managed relational SQL database service (PaaS).', ok: ['Azure SQL Database', 'SQL Database', 'Azure SQL'], why: 'Fully managed SQL Server engine.' },
    { t: 2, q: 'Type the name of the Azure globally distributed multi-model NoSQL database.', ok: ['Cosmos DB', 'Azure Cosmos DB', 'CosmosDB'], why: 'Cosmos DB offers multi-region writes and low latency.' },
    { t: 2, q: 'Type the name of the Azure identity service formerly called Azure Active Directory.', ok: ['Microsoft Entra ID', 'Entra ID', 'Azure AD', 'Azure Active Directory'], why: 'Renamed to Microsoft Entra ID.' },
    { t: 2, q: 'Type the name of the Azure service for private connectivity between on-premises and Azure that does NOT use the public internet.', ok: ['ExpressRoute', 'Azure ExpressRoute', 'Express Route'], why: 'ExpressRoute is a private dedicated connection.' },
    { t: 3, q: 'Type the name of the Azure feature that applies rules to resources to enforce standards, such as allowed regions.', ok: ['Azure Policy', 'Policy', 'policy'], why: 'Policy evaluates and enforces resource compliance.' },
    { t: 3, q: 'Type the name of the Azure tool that estimates the cost of services you plan to deploy.', ok: ['Pricing calculator', 'Azure Pricing calculator', 'Pricing Calculator'], why: 'The TCO calculator compares to on-premises.' },
    { t: 3, q: 'Type the name of the Azure feature that stops accidental deletion or modification of resources.', ok: ['Resource locks', 'Resource lock', 'Locks', 'lock', 'locks'], why: 'CanNotDelete and ReadOnly are the lock types.' },
    { t: 3, q: 'Type the name of the Azure service that provides personalized best-practice recommendations for cost, security and reliability.', ok: ['Azure Advisor', 'Advisor'], why: 'Advisor analyzes your resources.' },
    { t: 3, q: 'Type the name of the Azure service that provides a unified view of security posture and threat protection.', ok: ['Microsoft Defender for Cloud', 'Defender for Cloud', 'Azure Security Center'], why: 'Formerly Azure Security Center.' },
    { t: 3, q: 'Type the name of the Azure feature that groups subscriptions so you can apply policy and access control above them.', ok: ['Management groups', 'Management group', 'management groups'], why: 'Hierarchy: management group, subscription, resource group, resource.' },
    { t: 3, q: 'Type the name of the command-line tool, usable in PowerShell or Bash, for managing Azure cross-platform (two letters, abbreviation).', ok: ['Azure CLI', 'CLI', 'az', 'az cli'], why: 'Commands begin with az.' }
  ],
  tf: [
    { t: 1, q: 'In a public cloud, the provider owns and operates the hardware.', a: true, why: 'Customers rent capacity.' },
    { t: 1, q: 'Capital expenditure (CapEx) is the typical cost model of consumption-based cloud services.', a: false, why: 'Consumption-based pricing is OpEx.' },
    { t: 1, q: 'A hybrid cloud combines on-premises infrastructure with public cloud.', a: true, why: 'Azure Arc and ExpressRoute support hybrid designs.' },
    { t: 1, q: 'In IaaS, the customer is responsible for patching the guest operating system.', a: true, why: 'In SaaS the provider does it.' },
    { t: 1, q: 'High availability and scalability mean the same thing.', a: false, why: 'Availability is uptime. Scalability is the ability to handle growth.' },
    { t: 1, q: 'In the shared responsibility model, the customer is always responsible for their data and identities.', a: true, why: 'Regardless of service type.' },
    { t: 1, q: 'SaaS gives the customer the most control over the infrastructure.', a: false, why: 'IaaS gives the most control.' },
    { t: 1, q: 'Reliability, predictability and governance are benefits of the cloud.', a: true, why: 'Along with security and manageability.' },
    { t: 2, q: 'An Azure region is a set of datacenters connected by a low-latency network.', a: true, why: 'A region is a geographic area.' },
    { t: 2, q: 'Availability zones are separate physical locations within one Azure region.', a: true, why: 'Each has independent power, cooling and networking.' },
    { t: 2, q: 'All Azure regions have availability zones.', a: false, why: 'Not every region offers zones.' },
    { t: 2, q: 'A resource group can contain resources from multiple regions.', a: true, why: 'The group itself has a location for metadata only.' },
    { t: 2, q: 'A resource can belong to more than one resource group at the same time.', a: false, why: 'Each resource belongs to exactly one group.' },
    { t: 2, q: 'Azure Virtual Network lets Azure resources communicate with each other privately.', a: true, why: 'VNets are isolated, customer-defined networks.' },
    { t: 2, q: 'Azure Functions requires you to manage the underlying servers.', a: false, why: 'Functions is serverless.' },
    { t: 2, q: 'Azure Blob Storage can hold unstructured data.', a: true, why: 'Also Files, Queues and Tables exist in storage accounts.' },
    { t: 2, q: 'Azure Files offers fully managed file shares accessible over SMB.', a: true, why: 'NFS is supported as well.' },
    { t: 2, q: 'Microsoft Entra ID is an on-premises directory only.', a: false, why: 'It is a cloud identity and access management service.' },
    { t: 2, q: 'Multi-factor authentication requires two or more verification methods.', a: true, why: 'Something you know, have or are.' },
    { t: 2, q: 'Conditional Access policies can require MFA based on signals like location.', a: true, why: 'It is part of Entra ID.' },
    { t: 2, q: 'Azure Cosmos DB is a relational database only.', a: false, why: 'It is multi-model NoSQL.' },
    { t: 2, q: 'Azure Load Balancer distributes traffic at the transport layer (layer 4).', a: true, why: 'Application Gateway works at layer 7.' },
    { t: 3, q: 'Tags are name/value pairs used to organize resources and cost.', a: true, why: 'Tags are not inherited by default.' },
    { t: 3, q: 'Azure Policy can be assigned to a management group.', a: true, why: 'Child scopes inherit it.' },
    { t: 3, q: 'A ReadOnly lock still allows deleting the resource.', a: false, why: 'ReadOnly blocks changes and deletes; CanNotDelete blocks only deletes.' },
    { t: 3, q: 'Azure Service Health shows issues in Azure services and regions that affect you.', a: true, why: 'Azure status is the global view.' },
    { t: 3, q: 'Azure Monitor collects metrics and logs from Azure resources.', a: true, why: 'It also supports alerts.' },
    { t: 3, q: 'You pay for Azure Reservations by committing to one or three years of use.', a: true, why: 'This saves compared to pay-as-you-go.' },
    { t: 3, q: 'Azure Arc can manage on-premises and other cloud resources with Azure tools.', a: true, why: 'Arc extends the Azure control plane.' },
    { t: 3, q: 'ARM templates are an example of imperative scripting.', a: false, why: 'ARM templates and Bicep are declarative.' },
    { t: 3, q: 'Cost Management helps you analyze spending and set budgets.', a: true, why: 'Budgets can send alerts.' }
  ],
  pairs: [
    { t: 2, l: 'Azure Virtual Machines', r: 'IaaS compute with full OS control' },
    { t: 2, l: 'Virtual Machine Scale Sets', r: 'Autoscaling group of identical VMs' },
    { t: 2, l: 'Azure App Service', r: 'PaaS hosting for web apps and APIs' },
    { t: 2, l: 'Azure Functions', r: 'Serverless event-driven code' },
    { t: 2, l: 'Azure Container Instances', r: 'Run containers without managing VMs' },
    { t: 2, l: 'Azure Kubernetes Service', r: 'Managed Kubernetes' },
    { t: 2, l: 'Azure Virtual Desktop', r: 'Cloud-hosted desktops and apps' },
    { t: 2, l: 'Blob Storage', r: 'Object storage for unstructured data' },
    { t: 2, l: 'Azure Files', r: 'Managed SMB and NFS file shares' },
    { t: 2, l: 'Queue Storage', r: 'Simple message queue' },
    { t: 2, l: 'Azure SQL Database', r: 'Managed SQL Server database' },
    { t: 2, l: 'Azure Cosmos DB', r: 'Global multi-model NoSQL' },
    { t: 2, l: 'Azure Database for MySQL', r: 'Managed MySQL' },
    { t: 2, l: 'Azure Virtual Network', r: 'Private network in Azure' },
    { t: 2, l: 'VPN Gateway', r: 'Encrypted tunnel over the internet' },
    { t: 2, l: 'ExpressRoute', r: 'Private dedicated connection to Azure' },
    { t: 2, l: 'Azure Load Balancer', r: 'Layer 4 traffic distribution' },
    { t: 2, l: 'Application Gateway', r: 'Layer 7 load balancer with WAF' },
    { t: 2, l: 'Azure DNS', r: 'Host DNS zones in Azure' },
    { t: 2, l: 'Azure Front Door', r: 'Global web entry point and CDN' },
    { t: 2, l: 'Azure Bastion', r: 'Secure RDP and SSH through the portal' },
    { t: 2, l: 'Microsoft Entra ID', r: 'Cloud identity and access management' },
    { t: 2, l: 'Conditional Access', r: 'Policies on sign-in signals' },
    { t: 2, l: 'Azure Migrate', r: 'Assess and move servers and databases to Azure' },
    { t: 2, l: 'Azure IoT Hub', r: 'Connect and manage IoT devices' },
    { t: 2, l: 'Azure Machine Learning', r: 'Build and deploy ML models' },
    { t: 2, l: 'Azure Synapse Analytics', r: 'Data warehousing and analytics' },
    { t: 2, l: 'Azure Cognitive / AI Services', r: 'Prebuilt vision, speech and language APIs' },
    { t: 3, l: 'Azure Policy', r: 'Enforce standards on resources' },
    { t: 3, l: 'Resource locks', r: 'Prevent accidental delete or change' },
    { t: 3, l: 'Azure RBAC', r: 'Role-based access to resources' },
    { t: 3, l: 'Management groups', r: 'Organize subscriptions in a hierarchy' },
    { t: 3, l: 'Tags', r: 'Name/value metadata for organizing and billing' },
    { t: 3, l: 'Azure Blueprints / Template specs', r: 'Repeatable governed environments' },
    { t: 3, l: 'Microsoft Purview', r: 'Data governance and compliance' },
    { t: 3, l: 'Service Trust Portal', r: 'Microsoft compliance documentation' },
    { t: 3, l: 'Azure Monitor', r: 'Metrics, logs and alerts' },
    { t: 3, l: 'Azure Service Health', r: 'Outages and maintenance that affect you' },
    { t: 3, l: 'Azure Advisor', r: 'Best-practice recommendations' },
    { t: 3, l: 'Microsoft Defender for Cloud', r: 'Security posture and threat protection' },
    { t: 3, l: 'Cost Management', r: 'Analyze costs and set budgets' },
    { t: 3, l: 'Pricing calculator', r: 'Estimate the cost of planned services' },
    { t: 3, l: 'TCO calculator', r: 'Compare on-premises cost with Azure' },
    { t: 3, l: 'Azure Arc', r: 'Manage resources outside Azure from Azure' },
    { t: 3, l: 'ARM templates / Bicep', r: 'Declarative infrastructure as code' },
    { t: 3, l: 'Azure CLI', r: 'Cross-platform command-line management' },
    { t: 3, l: 'Azure Cloud Shell', r: 'Browser-based shell' },
    { t: 3, l: 'Azure Reservations', r: 'Discount for one or three year commitments' },
    { t: 1, l: 'Public cloud', r: 'Provider-owned shared infrastructure' },
    { t: 1, l: 'Private cloud', r: 'Cloud infrastructure used by a single organization' },
    { t: 1, l: 'Hybrid cloud', r: 'On-premises plus public cloud' },
    { t: 1, l: 'CapEx', r: 'Up-front spending on physical assets' },
    { t: 1, l: 'OpEx', r: 'Pay-as-you-go spending' },
    { t: 1, l: 'Elasticity', r: 'Scale resources with demand' },
    { t: 1, l: 'Availability zone', r: 'Isolated datacenter location inside a region' },
    { t: 1, l: 'Region pair', r: 'Two regions in the same geography for recovery' }
  ],
  scenarios: [
    { t: 2, q: 'A company wants to host a web app without managing servers or operating systems.', a: ['Azure App Service', 'Azure Virtual Machines', 'Azure ExpressRoute', 'Azure Files'], why: 'App Service is PaaS hosting.' },
    { t: 2, q: 'Run a small piece of code only when a message arrives, and pay only when it runs.', a: ['Azure Functions', 'Azure Virtual Machines', 'Azure Bastion', 'Azure DNS'], why: 'Functions is serverless and consumption-priced.' },
    { t: 2, q: 'Lift-and-shift a legacy server application that needs full control of the operating system.', a: ['Azure Virtual Machines', 'Azure Functions', 'Azure App Service', 'Azure Cosmos DB'], why: 'IaaS gives OS control.' },
    { t: 2, q: 'Store millions of images and videos at low cost.', a: ['Azure Blob Storage', 'Azure SQL Database', 'Azure Queue Storage', 'Azure Virtual Network'], why: 'Blob stores unstructured data.' },
    { t: 2, q: 'Replace an on-premises file server with a cloud file share mapped as a drive.', a: ['Azure Files', 'Azure Blob Storage', 'Azure Cosmos DB', 'Azure Functions'], why: 'Azure Files offers SMB shares.' },
    { t: 2, q: 'An app needs a globally distributed NoSQL database with low latency in many regions.', a: ['Azure Cosmos DB', 'Azure SQL Database', 'Azure Files', 'Azure Queue Storage'], why: 'Cosmos DB supports multi-region distribution.' },
    { t: 2, q: 'Migrate a SQL Server database to a managed service with automatic patching and backups.', a: ['Azure SQL Database or Managed Instance', 'A VM with SQL Server installed', 'Azure Blob Storage', 'Azure Cosmos DB'], why: 'Managed SQL offers PaaS operations.' },
    { t: 2, q: 'Connect an on-premises network to Azure over an encrypted tunnel on the internet.', a: ['VPN Gateway', 'ExpressRoute', 'Azure DNS', 'Azure Bastion'], why: 'ExpressRoute is private, not internet-based.' },
    { t: 2, q: 'Connect on-premises to Azure using a private, dedicated link with predictable latency.', a: ['ExpressRoute', 'VPN Gateway', 'Azure Front Door', 'Azure DNS'], why: 'ExpressRoute bypasses the public internet.' },
    { t: 2, q: 'Securely RDP and SSH into VMs from the portal without public IP addresses.', a: ['Azure Bastion', 'Azure Load Balancer', 'Azure Front Door', 'Azure DNS'], why: 'Bastion provides browser-based access.' },
    { t: 2, q: 'Filter inbound and outbound traffic to VM subnets by port and source.', a: ['Network security group', 'Azure Bastion', 'Azure Files', 'Azure Monitor'], why: 'NSGs hold allow and deny rules.' },
    { t: 2, q: 'Distribute traffic across web VMs at layer 7 and add a web application firewall.', a: ['Application Gateway', 'Azure Load Balancer', 'Azure DNS', 'ExpressRoute'], why: 'Application Gateway is layer 7 with WAF.' },
    { t: 2, q: 'Require users to verify with a phone app in addition to a password.', a: ['Multi-factor authentication', 'Azure Policy', 'Resource locks', 'Azure Advisor'], why: 'MFA adds a second factor.' },
    { t: 2, q: 'Let employees sign in once and access many cloud apps.', a: ['Single sign-on with Microsoft Entra ID', 'Azure Policy', 'Azure DNS', 'Azure Files'], why: 'Entra ID supports SSO.' },
    { t: 2, q: 'Run containers in Azure quickly without managing any VMs or orchestrators.', a: ['Azure Container Instances', 'Azure Virtual Machines', 'Azure Files', 'ExpressRoute'], why: 'ACI is the simplest container hosting.' },
    { t: 2, q: 'Orchestrate a large number of containers with scaling and rolling updates.', a: ['Azure Kubernetes Service', 'Azure Container Instances', 'Azure Functions', 'Azure DNS'], why: 'AKS is managed Kubernetes.' },
    { t: 2, q: 'Assess on-premises servers and plan a migration to Azure.', a: ['Azure Migrate', 'Azure Advisor', 'Azure Monitor', 'Azure Bastion'], why: 'Azure Migrate is the central hub.' },
    { t: 2, q: 'Give remote workers a Windows desktop hosted in the cloud.', a: ['Azure Virtual Desktop', 'Azure Functions', 'Azure DNS', 'Azure Files only'], why: 'AVD delivers virtual desktops and apps.' },
    { t: 3, q: 'Make sure resources can only be created in approved regions.', a: ['Azure Policy', 'Resource locks', 'Azure Advisor', 'Azure Monitor'], why: 'Policy enforces rules on resource properties.' },
    { t: 3, q: 'Prevent anyone from accidentally deleting a production resource group.', a: ['A CanNotDelete resource lock', 'Azure Policy only', 'A tag', 'Azure Advisor'], why: 'Locks prevent deletion even for owners.' },
    { t: 3, q: 'Give a user read-only access to every resource in one subscription.', a: ['Assign the Reader role at the subscription scope', 'Make them Owner', 'Create a policy', 'Add a lock'], why: 'RBAC grants roles at a scope.' },
    { t: 3, q: 'Apply a policy across ten subscriptions at once.', a: ['Assign it to a management group', 'Assign it to each resource', 'Create ten tags', 'Use Azure Bastion'], why: 'Management groups sit above subscriptions.' },
    { t: 3, q: 'Estimate monthly cost for a new set of VMs and storage before deploying.', a: ['Pricing calculator', 'Cost Management', 'Azure Advisor', 'Azure Service Health'], why: 'Pricing calculator forecasts planned services.' },
    { t: 3, q: 'Compare the cost of running servers on-premises with running them in Azure.', a: ['TCO calculator', 'Azure Monitor', 'Azure Policy', 'Resource locks'], why: 'TCO compares total cost of ownership.' },
    { t: 3, q: 'Alert the team when monthly spend passes a set amount.', a: ['Budgets in Cost Management', 'Azure Policy', 'Azure Bastion', 'Resource locks'], why: 'Budgets send threshold notifications.' },
    { t: 3, q: 'Get recommendations to cut costs and improve reliability for existing resources.', a: ['Azure Advisor', 'Azure Pricing calculator', 'Azure Files', 'Azure DNS'], why: 'Advisor analyzes deployed resources.' },
    { t: 3, q: 'Find out whether an Azure outage in your region affects your resources.', a: ['Azure Service Health', 'Azure Advisor', 'Azure Policy', 'Tags'], why: 'Service Health is personalized.' },
    { t: 3, q: 'Collect CPU metrics and logs and trigger an alert when CPU is high.', a: ['Azure Monitor', 'Azure Policy', 'Azure Migrate', 'Resource locks'], why: 'Monitor handles metrics, logs and alerts.' },
    { t: 3, q: 'Manage servers running in another cloud or on-premises using Azure tools.', a: ['Azure Arc', 'Azure Bastion', 'Azure Files', 'Azure DNS'], why: 'Arc extends Azure management.' },
    { t: 3, q: 'Deploy the same set of resources repeatedly from a declarative file.', a: ['ARM template or Bicep', 'Manual portal clicks', 'Azure Monitor', 'Azure Advisor'], why: 'Infrastructure as code gives repeatability.' },
    { t: 3, q: 'See your overall security posture and get recommendations to harden resources.', a: ['Microsoft Defender for Cloud', 'Azure Service Health', 'Azure Files', 'Azure Migrate'], why: 'Defender for Cloud includes secure score.' },
    { t: 3, q: 'Download Microsoft compliance and audit documents.', a: ['Service Trust Portal', 'Azure Advisor', 'Azure Monitor', 'Azure Bastion'], why: 'It hosts compliance reports.' },
    { t: 3, q: 'Pay less for VMs by committing to one or three years of use.', a: ['Azure Reservations', 'Pay-as-you-go', 'Spot only', 'Resource locks'], why: 'Reservations discount committed use.' },
    { t: 3, q: 'Use unused Azure capacity at a deep discount for interruptible workloads.', a: ['Azure Spot VMs', 'Azure Reservations', 'Pay-as-you-go VMs', 'Dedicated hosts'], why: 'Spot VMs can be evicted.' },
    { t: 1, q: 'Which cloud model needs the least management by the customer: running Microsoft 365?', a: ['SaaS', 'PaaS', 'IaaS', 'On-premises'], why: 'The provider manages everything but your data and access.' }
  ],
  sorters: [
    {
      t: 1, title: 'Cloud service models', prompt: 'IaaS, PaaS or SaaS?', buckets: ['IaaS', 'PaaS', 'SaaS'],
      items: [
        ['Azure Virtual Machines', 0], ['Azure App Service', 1], ['Microsoft 365', 2], ['Azure SQL Database', 1],
        ['Azure Virtual Network', 0], ['Dynamics 365', 2], ['Azure Functions', 1], ['Azure Blob Storage', 0],
        ['Outlook on the web', 2], ['Azure Kubernetes Service', 1], ['You patch the guest OS', 0], ['You manage only your app and data', 1]
      ]
    },
    {
      t: 1, title: 'Shared responsibility', prompt: 'Who is responsible?', buckets: ['Microsoft', 'Customer'],
      items: [
        ['Physical datacenter security', 0, 'Always the provider.'],
        ['Information and data', 1, 'Always the customer.'],
        ['Accounts and identities', 1, 'Always the customer.'],
        ['Physical network and hosts', 0, 'The provider owns them.'],
        ['Guest OS patching on a VM', 1, 'In IaaS the customer patches the OS.'],
        ['OS patching in Azure App Service', 0, 'PaaS shifts it to Microsoft.'],
        ['Client devices', 1, 'Always the customer.'],
        ['The hypervisor', 0, 'Provider infrastructure.']
      ]
    },
    {
      t: 2, title: 'Storage services', prompt: 'Which Azure Storage service fits?', buckets: ['Blob', 'Files', 'Queue', 'Table'],
      items: [
        ['Videos and backups', 0], ['A mapped network drive shared by many VMs', 1], ['Messages between app components', 2],
        ['Key/attribute NoSQL data', 3], ['Static website content', 0], ['SMB file share replacing a file server', 1],
        ['Asynchronous work items', 2], ['Images served to a web page', 0]
      ]
    },
    {
      t: 3, title: 'Which governance tool?', prompt: 'Which tool fits?', buckets: ['Policy', 'RBAC', 'Locks', 'Tags'],
      items: [
        ['Only allow resources in West Europe', 0], ['Let Priya restart VMs but not delete them', 1], ['Stop deletion of a production database', 2],
        ['Label resources by cost center', 3], ['Require every resource to have an owner tag', 0], ['Grant the Contributor role on a resource group', 1],
        ['Make a resource read-only', 2], ['Group billing by department', 3]
      ]
    },
    {
      t: 3, title: 'Cost tools', prompt: 'Which cost tool?', buckets: ['Pricing calculator', 'TCO calculator', 'Cost Management'],
      items: [
        ['Estimate a planned deployment', 0], ['Compare on-premises cost with Azure', 1], ['Analyze actual spending', 2],
        ['Set a budget alert', 2], ['Model monthly cost of VMs before deploying', 0], ['Build a migration business case', 1]
      ]
    }
  ],
  builds: [
    {
      t: 2, title: 'Web app with a database', brief: 'Host a customer web app with no server management and a managed relational database.',
      slots: [
        { label: 'Hosting', a: ['Azure App Service', 'Azure Files', 'Azure DNS', 'ExpressRoute'], why: 'PaaS hosting for web apps.' },
        { label: 'Database', a: ['Azure SQL Database', 'Azure Queue Storage', 'Azure Bastion', 'Azure Advisor'], why: 'Managed SQL engine.' },
        { label: 'Static files and uploads', a: ['Azure Blob Storage', 'Azure Policy', 'Azure Monitor', 'VPN Gateway'], why: 'Blob stores unstructured data.' },
        { label: 'Traffic inspection and filtering', a: ['Application Gateway with WAF', 'Azure Files', 'Azure Migrate', 'Azure Advisor'], why: 'Layer 7 with a firewall.' }
      ]
    },
    {
      t: 2, title: 'Hybrid connection', brief: 'Connect headquarters to Azure privately and keep admin access secure.',
      slots: [
        { label: 'Private dedicated link', a: ['ExpressRoute', 'Azure DNS', 'Blob Storage', 'Azure Functions'], why: 'Not over the public internet.' },
        { label: 'Network inside Azure', a: ['Azure Virtual Network', 'Azure Cosmos DB', 'Azure Advisor', 'Resource locks'], why: 'VNets isolate your resources.' },
        { label: 'Admin access to VMs without public IPs', a: ['Azure Bastion', 'Azure Files', 'Azure Migrate', 'Azure Policy'], why: 'Bastion uses the portal.' }
      ]
    },
    {
      t: 2, title: 'Event-driven processing', brief: 'Process uploaded files automatically and store results globally.',
      slots: [
        { label: 'Trigger-based code', a: ['Azure Functions', 'Azure Virtual Machines running 24/7', 'ExpressRoute', 'Azure Bastion'], why: 'Serverless and event-driven.' },
        { label: 'Incoming files', a: ['Azure Blob Storage', 'Azure DNS', 'Azure Policy', 'Azure Advisor'], why: 'Blob fits uploads.' },
        { label: 'Results with global low latency', a: ['Azure Cosmos DB', 'Azure Files', 'VPN Gateway', 'Resource locks'], why: 'Multi-region NoSQL.' }
      ]
    },
    {
      t: 3, title: 'Govern a new subscription', brief: 'Enforce rules, limit access and keep production safe.',
      slots: [
        { label: 'Enforce allowed regions', a: ['Azure Policy', 'Azure Advisor', 'Azure Migrate', 'Azure DNS'], why: 'Policy enforces standards.' },
        { label: 'Give the team the right access', a: ['Azure RBAC role assignments', 'Resource locks', 'Tags', 'Azure Monitor'], why: 'RBAC controls who can do what.' },
        { label: 'Stop accidental deletion', a: ['CanNotDelete lock', 'Azure Bastion', 'Azure Functions', 'Pricing calculator'], why: 'Locks block deletes.' },
        { label: 'Apply across many subscriptions', a: ['Management groups', 'Azure Files', 'Azure DNS', 'ExpressRoute'], why: 'They sit above subscriptions.' }
      ]
    },
    {
      t: 3, title: 'Watch cost and health', brief: 'Track spend, plan costs and respond to problems.',
      slots: [
        { label: 'Estimate before deploying', a: ['Pricing calculator', 'Azure Policy', 'Azure Bastion', 'Resource locks'], why: 'It estimates planned services.' },
        { label: 'Alert on spend', a: ['Budgets in Cost Management', 'Azure DNS', 'Azure Files', 'Azure Migrate'], why: 'Budgets alert on thresholds.' },
        { label: 'Metrics and alerts for resources', a: ['Azure Monitor', 'Azure Policy', 'Azure Advisor', 'Tags'], why: 'Monitor collects telemetry.' },
        { label: 'Know about regional outages', a: ['Azure Service Health', 'Azure Migrate', 'Resource locks', 'Azure Files'], why: 'Personalized health.' }
      ]
    },
    {
      t: 1, title: 'Highly available and scalable', brief: 'Keep an app running through datacenter failure and traffic spikes.',
      slots: [
        { label: 'Survive a datacenter failure', a: ['Availability zones', 'One VM in one zone', 'A resource lock', 'A tag'], why: 'Zones are separate datacenters.' },
        { label: 'Handle traffic spikes', a: ['Autoscale / Virtual Machine Scale Sets', 'A single large VM', 'Azure Policy', 'Azure Advisor'], why: 'Elasticity matches demand.' },
        { label: 'Spread incoming requests', a: ['Azure Load Balancer', 'Azure Files', 'Azure Migrate', 'Resource locks'], why: 'Distributes traffic.' }
      ]
    }
  ]
};
