/* Content pack: AWS Certified Cloud Practitioner (CLF-C02).
 * Multiple-choice questions come from content/bank.json (parsed from the 400-question
 * practice set). Everything below is original practice content written for this game. */
window.CONTENT = {
  meta: {
    exam: 'AWS Certified Cloud Practitioner CLF-C02',
    title: 'AWS Cloud Practitioner Arcade',
    brand: ['AWS Cloud Practitioner', 'Arcade'],
    bankUrl: 'content/bank.json',
    storageKey: 'awsclf.v1',
    topicWord: 'domains',
    matchMono: false,
    games: ['quest', 'scenario', 'sorter', 'build', 'blitz', 'match']
  },

  topics: [
    { id: 1, name: 'Cloud concepts', long: 'Domain 1 \u00b7 about 24% of the exam' },
    { id: 2, name: 'Security & compliance', long: 'Domain 2 \u00b7 about 30% of the exam' },
    { id: 3, name: 'Technology & services', long: 'Domain 3 \u00b7 about 34% of the exam' },
    { id: 4, name: 'Billing & pricing', long: 'Domain 4 \u00b7 about 12% of the exam' }
  ],

  typed: [
    { t: 3, q: 'Type the name of the AWS serverless compute service that runs your code in response to events.', ok: ['Lambda', 'AWS Lambda'], why: 'Lambda runs functions without servers to manage.' },
    { t: 3, q: 'Type the name of the AWS object storage service.', ok: ['S3', 'Amazon S3'], why: 'Simple Storage Service stores objects in buckets.' },
    { t: 3, q: 'Type the abbreviation of the AWS managed relational database service.', ok: ['RDS', 'Amazon RDS'], why: 'Relational Database Service.' },
    { t: 3, q: 'Type the name of the AWS DNS service.', ok: ['Route 53', 'Amazon Route 53', 'Route53'], why: 'Port 53 is the DNS port.' },
    { t: 3, q: 'Type the name of the AWS content delivery network.', ok: ['CloudFront', 'Amazon CloudFront'], why: 'CloudFront caches content at edge locations.' },
    { t: 3, q: 'Type the name of the AWS managed NoSQL key-value database.', ok: ['DynamoDB', 'Amazon DynamoDB'], why: 'Single-digit millisecond performance at any scale.' },
    { t: 3, q: 'Type the abbreviation of the AWS block storage service used for EC2 volumes.', ok: ['EBS', 'Amazon EBS'], why: 'Elastic Block Store.' },
    { t: 3, q: 'Type the abbreviation of the AWS managed Kubernetes service.', ok: ['EKS', 'Amazon EKS'], why: 'Elastic Kubernetes Service.' },
    { t: 2, q: 'Type the abbreviation of the AWS service that manages users, groups, roles and permissions.', ok: ['IAM', 'AWS IAM'], why: 'Identity and Access Management.' },
    { t: 2, q: 'Type the name of the AWS service that records API calls made in your account.', ok: ['CloudTrail', 'AWS CloudTrail'], why: 'CloudTrail answers who did what and when. CloudWatch is for metrics and logs.' },
    { t: 2, q: 'Type the name of the AWS service that provides DDoS protection.', ok: ['Shield', 'AWS Shield'], why: 'Shield Standard is on by default for all customers.' },
    { t: 2, q: 'Type the abbreviation of the AWS web application firewall.', ok: ['WAF', 'AWS WAF'], why: 'WAF filters HTTP requests, for example SQL injection.' },
    { t: 2, q: 'Type the name of the AWS service that stores and rotates secrets such as database passwords.', ok: ['Secrets Manager', 'AWS Secrets Manager'], why: 'It can rotate credentials automatically.' },
    { t: 3, q: 'Type the name of the AWS service that collects metrics, logs and alarms for monitoring.', ok: ['CloudWatch', 'Amazon CloudWatch'], why: 'CloudWatch monitors performance. CloudTrail audits API activity.' },
    { t: 1, q: 'Type the name for one or more discrete data centers with redundant power and networking inside a Region.', ok: ['Availability Zone', 'availability zone', 'AZ', 'Availability Zones'], why: 'A Region has multiple Availability Zones.' },
    { t: 1, q: 'Type the number of pillars in the AWS Well-Architected Framework.', ok: ['6', 'six'], why: 'Operational excellence, security, reliability, performance efficiency, cost optimization, sustainability.' },
    { t: 1, q: 'Type the name of the AWS service that provisions infrastructure from templates (infrastructure as code).', ok: ['CloudFormation', 'AWS CloudFormation'], why: 'Templates describe the resources, CloudFormation builds them.' },
    { t: 4, q: 'Type the name of the AWS tool that visualizes and analyzes your past costs and usage.', ok: ['Cost Explorer', 'AWS Cost Explorer'], why: 'Budgets alerts, Cost Explorer analyzes.' },
    { t: 4, q: 'Type the name of the EC2 purchasing option that offers up to 90% off but can be interrupted.', ok: ['Spot', 'Spot Instances', 'Spot Instance'], why: 'Spot uses spare capacity that AWS can reclaim.' },
    { t: 4, q: 'Type the name of the AWS tool that estimates the cost of an architecture before you build it.', ok: ['Pricing Calculator', 'AWS Pricing Calculator'], why: 'It builds estimates for planned usage.' }
  ],

  tf: [
    { t: 1, q: 'An AWS Region consists of multiple Availability Zones.', a: true, why: 'Each Region has at least three AZs in most cases.' },
    { t: 1, q: 'Elasticity means you can automatically match resources to demand.', a: true, why: 'Scale out when busy, scale in when quiet.' },
    { t: 1, q: 'With pay-as-you-go pricing you make a large upfront capital expense.', a: false, why: 'Cloud shifts spend from CapEx to OpEx.' },
    { t: 1, q: 'CloudFront caches content at edge locations close to users.', a: true, why: 'This reduces latency.' },
    { t: 1, q: 'Data transferred into AWS from the internet is generally free.', a: true, why: 'Data transfer out is what usually costs money.' },
    { t: 2, q: 'Under the shared responsibility model, AWS patches the guest operating system on your EC2 instances.', a: false, why: 'You patch the guest OS on EC2. AWS handles the host and hardware.' },
    { t: 2, q: 'AWS is responsible for the physical security of its data centers.', a: true, why: 'Security OF the cloud is AWS.' },
    { t: 2, q: 'Customers are responsible for managing their own IAM users and permissions.', a: true, why: 'Security IN the cloud is the customer.' },
    { t: 2, q: 'You should use the root user for everyday administration.', a: false, why: 'Lock the root user away, protect it with MFA, and use IAM identities.' },
    { t: 2, q: 'Multi-factor authentication adds a second proof of identity beyond a password.', a: true, why: 'Enable it for the root user and for privileged IAM users.' },
    { t: 2, q: 'Network ACLs are stateful.', a: false, why: 'Network ACLs are stateless. Security groups are stateful.' },
    { t: 2, q: 'AWS Artifact gives you on-demand access to AWS compliance reports.', a: true, why: 'For example SOC and ISO reports.' },
    { t: 3, q: 'Amazon S3 is a block storage service.', a: false, why: 'S3 is object storage. EBS is block storage.' },
    { t: 3, q: 'With AWS Lambda you must provision and manage servers.', a: false, why: 'Lambda is serverless.' },
    { t: 3, q: 'Amazon RDS manages backups and patching of the database engine for you.', a: true, why: 'That is the point of a managed database.' },
    { t: 3, q: 'Amazon EC2 is a serverless compute service.', a: false, why: 'EC2 gives you virtual servers you manage. Lambda and Fargate are serverless.' },
    { t: 3, q: 'A VPC is a logically isolated virtual network in your AWS account.', a: true, why: 'You control subnets, routing and gateways.' },
    { t: 3, q: 'Amazon EFS provides a shared file system that many EC2 instances can mount.', a: true, why: 'EBS volumes attach to one instance at a time in most cases.' },
    { t: 3, q: 'Amazon Route 53 can route users based on latency.', a: true, why: 'It also supports failover, geolocation and weighted routing.' },
    { t: 4, q: 'Reserved Instances give a discount in return for a one- or three-year commitment.', a: true, why: 'Savings Plans work on a similar commitment model.' },
    { t: 4, q: 'Spot Instances suit workloads that must never be interrupted.', a: false, why: 'AWS can reclaim Spot capacity, so workloads must tolerate interruption.' },
    { t: 4, q: 'AWS Budgets can alert you when costs exceed a threshold.', a: true, why: 'It also supports forecasted spend alerts.' },
    { t: 4, q: 'The Basic Support plan includes 24/7 phone support from Cloud Support Engineers.', a: false, why: 'Basic has no technical support cases. Business and above include 24/7 phone.' },
    { t: 4, q: 'Consolidated billing combines usage across accounts in an AWS Organization to reach volume discounts.', a: true, why: 'You also get a single bill.' },
    { t: 4, q: 'The AWS Pricing Calculator estimates the cost of a planned architecture.', a: true, why: 'Cost Explorer looks at costs you have already incurred.' }
  ],

  pairs: [
    { t: 3, l: 'Amazon EC2', r: 'Resizable virtual servers' },
    { t: 3, l: 'AWS Lambda', r: 'Run code without managing servers' },
    { t: 3, l: 'Amazon S3', r: 'Object storage in buckets' },
    { t: 3, l: 'Amazon EBS', r: 'Block storage for EC2' },
    { t: 3, l: 'Amazon EFS', r: 'Shared elastic file system' },
    { t: 3, l: 'Amazon RDS', r: 'Managed relational database' },
    { t: 3, l: 'Amazon Aurora', r: 'Cloud-built MySQL and PostgreSQL compatible database' },
    { t: 3, l: 'Amazon DynamoDB', r: 'Managed NoSQL key-value database' },
    { t: 3, l: 'Amazon Redshift', r: 'Data warehouse for analytics' },
    { t: 3, l: 'Amazon ElastiCache', r: 'In-memory caching' },
    { t: 3, l: 'Amazon VPC', r: 'Isolated virtual network' },
    { t: 3, l: 'Amazon Route 53', r: 'DNS and domain registration' },
    { t: 3, l: 'Amazon CloudFront', r: 'Content delivery network' },
    { t: 3, l: 'Elastic Load Balancing', r: 'Spreads traffic across targets' },
    { t: 3, l: 'EC2 Auto Scaling', r: 'Adds and removes instances with demand' },
    { t: 3, l: 'Amazon SNS', r: 'Pub/sub notifications to many subscribers' },
    { t: 3, l: 'Amazon SQS', r: 'Message queue that decouples components' },
    { t: 3, l: 'Amazon EKS', r: 'Managed Kubernetes' },
    { t: 3, l: 'Amazon ECS', r: 'Container orchestration' },
    { t: 3, l: 'AWS Fargate', r: 'Serverless compute for containers' },
    { t: 3, l: 'AWS Elastic Beanstalk', r: 'Deploy apps without managing infrastructure' },
    { t: 3, l: 'Amazon Lightsail', r: 'Simple virtual servers with predictable pricing' },
    { t: 3, l: 'Amazon S3 Glacier', r: 'Low-cost archive storage' },
    { t: 3, l: 'Amazon Kinesis', r: 'Real-time streaming data' },
    { t: 3, l: 'Amazon Athena', r: 'Query data in S3 with SQL' },
    { t: 3, l: 'AWS Direct Connect', r: 'Dedicated private network connection to AWS' },
    { t: 3, l: 'AWS Snowball', r: 'Physical device for moving large data' },
    { t: 3, l: 'AWS Outposts', r: 'AWS infrastructure in your own data center' },
    { t: 3, l: 'Amazon API Gateway', r: 'Create and manage APIs' },
    { t: 3, l: 'AWS Step Functions', r: 'Orchestrate serverless workflows' },
    { t: 3, l: 'Amazon CloudWatch', r: 'Metrics, logs and alarms' },
    { t: 2, l: 'AWS IAM', r: 'Manage identities and permissions' },
    { t: 2, l: 'AWS Shield', r: 'DDoS protection' },
    { t: 2, l: 'AWS WAF', r: 'Web application firewall' },
    { t: 2, l: 'AWS KMS', r: 'Create and manage encryption keys' },
    { t: 2, l: 'Amazon Cognito', r: 'Sign-up and sign-in for apps' },
    { t: 2, l: 'Amazon GuardDuty', r: 'Threat detection' },
    { t: 2, l: 'Amazon Inspector', r: 'Vulnerability scanning' },
    { t: 2, l: 'Amazon Macie', r: 'Find sensitive data in S3' },
    { t: 2, l: 'AWS Artifact', r: 'Compliance reports on demand' },
    { t: 2, l: 'AWS Secrets Manager', r: 'Store and rotate secrets' },
    { t: 2, l: 'AWS Organizations', r: 'Manage multiple accounts centrally' },
    { t: 2, l: 'AWS CloudTrail', r: 'Log of API activity' },
    { t: 2, l: 'AWS Config', r: 'Track resource configuration changes' },
    { t: 2, l: 'Security group', r: 'Stateful firewall at the instance level' },
    { t: 2, l: 'Network ACL', r: 'Stateless firewall at the subnet level' },
    { t: 4, l: 'AWS Cost Explorer', r: 'Visualize and analyze costs' },
    { t: 4, l: 'AWS Budgets', r: 'Alert when spend crosses a threshold' },
    { t: 4, l: 'AWS Pricing Calculator', r: 'Estimate the cost of a planned workload' },
    { t: 4, l: 'AWS Trusted Advisor', r: 'Best-practice checks on cost, security and more' },
    { t: 4, l: 'Savings Plans', r: 'Discount for committing to steady usage' },
    { t: 4, l: 'Spot Instances', r: 'Deep discount on interruptible spare capacity' },
    { t: 4, l: 'Reserved Instances', r: 'Discount for a one- or three-year commitment' },
    { t: 4, l: 'AWS Marketplace', r: 'Buy third-party software' },
    { t: 1, l: 'Region', r: 'Geographic area with multiple AZs' },
    { t: 1, l: 'Availability Zone', r: 'One or more data centers in a Region' },
    { t: 1, l: 'Edge location', r: 'Caches content near users' },
    { t: 1, l: 'Well-Architected Framework', r: 'Best-practice guidance in six pillars' },
    { t: 1, l: 'AWS CloudFormation', r: 'Infrastructure as code' },
    { t: 1, l: 'Elasticity', r: 'Scale resources up and down with demand' }
  ],

  scenarios: [
    { t: 3, q: 'A company wants to host a static website with the least operational effort.', a: ['Amazon S3 static website hosting', 'Amazon EC2 running a web server', 'Amazon RDS', 'AWS Direct Connect'], why: 'S3 serves static files with no servers to run.' },
    { t: 3, q: 'Code must run only when a file lands in a bucket, and the team wants no servers to manage.', a: ['AWS Lambda', 'Amazon EC2', 'Amazon Lightsail', 'AWS Snowball'], why: 'Lambda is event-driven and serverless.' },
    { t: 3, q: 'An app needs a managed MySQL database with automated backups and Multi-AZ failover.', a: ['Amazon RDS', 'Amazon DynamoDB', 'Amazon Redshift', 'Amazon S3'], why: 'RDS manages relational engines such as MySQL.' },
    { t: 3, q: 'A game needs a database with single-digit millisecond latency at huge scale and a flexible schema.', a: ['Amazon DynamoDB', 'Amazon Redshift', 'Amazon RDS for Oracle', 'AWS Glue'], why: 'DynamoDB is a managed NoSQL key-value store.' },
    { t: 3, q: 'Analysts need to run complex SQL queries across petabytes of structured data.', a: ['Amazon Redshift', 'Amazon DynamoDB', 'Amazon ElastiCache', 'Amazon SQS'], why: 'Redshift is the data warehouse.' },
    { t: 3, q: 'Video must reach viewers worldwide with low latency by caching near them.', a: ['Amazon CloudFront', 'Amazon Route 53', 'AWS Direct Connect', 'Amazon VPC'], why: 'CloudFront is the CDN.' },
    { t: 3, q: 'A producer sends messages that a consumer will process later, keeping the two decoupled.', a: ['Amazon SQS', 'Amazon Route 53', 'AWS CloudTrail', 'Amazon EBS'], why: 'SQS is a message queue.' },
    { t: 3, q: 'An alert must go to many subscribers by email and SMS when an event occurs.', a: ['Amazon SNS', 'Amazon SQS', 'AWS Lambda', 'Amazon S3'], why: 'SNS fans out notifications.' },
    { t: 3, q: 'Incoming traffic must be spread across several EC2 instances.', a: ['Elastic Load Balancing', 'Amazon Route 53 only', 'AWS Shield', 'Amazon EBS'], why: 'ELB distributes traffic across targets.' },
    { t: 3, q: 'EC2 capacity should grow when CPU load rises and shrink when it falls.', a: ['Amazon EC2 Auto Scaling', 'AWS Snowball', 'AWS Artifact', 'Amazon Macie'], why: 'Auto Scaling adjusts capacity automatically.' },
    { t: 3, q: 'Tens of terabytes must reach AWS, but the network link is too slow.', a: ['AWS Snowball', 'Amazon CloudFront', 'AWS Shield', 'Amazon Route 53'], why: 'The Snow Family moves data physically.' },
    { t: 3, q: 'A company needs a dedicated private connection between its data center and AWS.', a: ['AWS Direct Connect', 'Amazon CloudFront', 'Amazon SNS', 'AWS Lambda'], why: 'Direct Connect is a dedicated network link.' },
    { t: 3, q: 'Run containers without managing the underlying servers.', a: ['AWS Fargate', 'Amazon EC2 with self-managed Docker', 'Amazon RDS', 'AWS Glue'], why: 'Fargate is serverless compute for containers.' },
    { t: 3, q: 'Query data sitting in S3 using standard SQL without loading it into a database.', a: ['Amazon Athena', 'Amazon RDS', 'Amazon ElastiCache', 'Amazon Lightsail'], why: 'Athena queries S3 in place.' },
    { t: 3, q: 'Keep data for many years at the lowest storage cost, with hours-long retrieval acceptable.', a: ['Amazon S3 Glacier', 'Amazon EBS', 'Amazon EFS', 'Amazon S3 Standard'], why: 'Glacier classes are for archives.' },
    { t: 3, q: 'Many Linux EC2 instances must mount the same shared file system.', a: ['Amazon EFS', 'Amazon EBS', 'Amazon S3 Glacier', 'AWS Snowball'], why: 'EFS is shared file storage.' },
    { t: 3, q: 'Developers want to upload code and let AWS handle provisioning, load balancing and scaling.', a: ['AWS Elastic Beanstalk', 'Amazon Macie', 'AWS Artifact', 'AWS Direct Connect'], why: 'Beanstalk deploys and manages the stack for you.' },
    { t: 3, q: 'A site must ingest and process real-time clickstream data.', a: ['Amazon Kinesis', 'Amazon S3 Glacier', 'AWS Artifact', 'Amazon Lightsail'], why: 'Kinesis handles streaming data.' },
    { t: 2, q: 'A web application must be protected from SQL injection and cross-site scripting.', a: ['AWS WAF', 'AWS Shield', 'Amazon Macie', 'AWS Artifact'], why: 'WAF filters application-layer requests.' },
    { t: 2, q: 'A company wants protection against DDoS attacks.', a: ['AWS Shield', 'AWS KMS', 'Amazon Cognito', 'AWS Config'], why: 'Shield protects against DDoS.' },
    { t: 2, q: 'An account needs continuous threat detection for malicious activity and unauthorized behavior.', a: ['Amazon GuardDuty', 'AWS Artifact', 'Amazon Route 53', 'AWS Budgets'], why: 'GuardDuty analyzes logs for threats.' },
    { t: 2, q: 'You must discover personally identifiable information stored in S3 buckets.', a: ['Amazon Macie', 'AWS Shield', 'Amazon Inspector', 'AWS Snowball'], why: 'Macie finds sensitive data.' },
    { t: 2, q: 'An auditor asks for AWS SOC and ISO compliance reports.', a: ['AWS Artifact', 'AWS CloudTrail', 'AWS Config', 'Amazon Inspector'], why: 'Artifact is the compliance document portal.' },
    { t: 2, q: 'You need to create and control the encryption keys that protect your data.', a: ['AWS KMS', 'AWS Shield', 'Amazon Cognito', 'AWS WAF'], why: 'KMS manages keys.' },
    { t: 2, q: 'An EC2 application needs access to S3 without storing access keys on the instance.', a: ['An IAM role', 'The root user access key', 'A shared IAM user password', 'A public bucket'], why: 'Roles supply temporary credentials.' },
    { t: 2, q: 'A mobile app needs user sign-up and sign-in.', a: ['Amazon Cognito', 'AWS Shield', 'AWS Config', 'Amazon Redshift'], why: 'Cognito handles app identities.' },
    { t: 2, q: 'You need to find out who deleted an S3 bucket and when.', a: ['AWS CloudTrail', 'Amazon CloudWatch metrics', 'AWS Budgets', 'AWS Pricing Calculator'], why: 'CloudTrail records API calls.' },
    { t: 2, q: 'Scan EC2 instances for software vulnerabilities.', a: ['Amazon Inspector', 'Amazon Macie', 'AWS Shield', 'AWS Artifact'], why: 'Inspector assesses workloads for vulnerabilities.' },
    { t: 2, q: 'Centrally manage many AWS accounts and apply guardrails across them.', a: ['AWS Organizations', 'AWS Snowball', 'Amazon Lightsail', 'AWS Direct Connect'], why: 'Organizations groups accounts and applies SCPs.' },
    { t: 4, q: 'A steady workload will run for the next three years. Which option gives the biggest discount?', a: ['3-year Reserved Instances or Savings Plans', 'On-Demand Instances', 'Spot Instances', 'Dedicated Hosts billed hourly'], why: 'Long commitments earn the deepest discounts.' },
    { t: 4, q: 'Fault-tolerant batch jobs that can be interrupted need the lowest possible compute cost.', a: ['Spot Instances', 'On-Demand Instances', 'Reserved Instances', 'Dedicated Hosts'], why: 'Spot offers up to 90% off.' },
    { t: 4, q: 'A short-term, unpredictable workload cannot be interrupted and needs no commitment.', a: ['On-Demand Instances', 'Spot Instances', '3-year Reserved Instances', 'Savings Plans'], why: 'On-Demand needs no commitment.' },
    { t: 4, q: 'You want an alert when monthly spend is forecast to exceed $500.', a: ['AWS Budgets', 'AWS Cost Explorer', 'AWS CloudTrail', 'AWS Artifact'], why: 'Budgets sends threshold alerts.' },
    { t: 4, q: 'You want charts of past spending by service and month.', a: ['AWS Cost Explorer', 'AWS Budgets', 'AWS Config', 'Amazon Inspector'], why: 'Cost Explorer analyzes historical cost.' },
    { t: 4, q: 'Estimate the monthly cost of a new architecture before building it.', a: ['AWS Pricing Calculator', 'AWS Cost Explorer', 'AWS Trusted Advisor', 'AWS CloudTrail'], why: 'The calculator forecasts planned usage.' },
    { t: 4, q: 'You want checks across cost optimization, security, fault tolerance, performance and service limits.', a: ['AWS Trusted Advisor', 'AWS Artifact', 'AWS Snowball', 'Amazon Macie'], why: 'Trusted Advisor gives best-practice recommendations.' },
    { t: 4, q: 'Which is the lowest-cost support plan with 24/7 phone access and a one-hour response for a production system down?', a: ['Business Support', 'Basic Support', 'Developer Support', 'Enterprise Support'], why: 'Developer is business-hours email. Enterprise costs more.' },
    { t: 4, q: 'Several accounts should share volume discounts and receive one bill.', a: ['AWS Organizations consolidated billing', 'AWS Budgets', 'AWS Artifact', 'Amazon Macie'], why: 'Consolidated billing aggregates usage.' },
    { t: 1, q: 'A workload must stay available if one data center fails.', a: ['Deploy across multiple Availability Zones', 'Use one large instance', 'Use one subnet in one AZ', 'Increase the EBS volume size'], why: 'AZs are isolated from one another.' },
    { t: 1, q: 'Users on different continents need low latency and disaster recovery across geographies.', a: ['Use multiple AWS Regions', 'Use more subnets in one AZ', 'Use a larger instance type', 'Turn on MFA'], why: 'Regions are independent geographic areas.' },
    { t: 1, q: 'A team must create identical environments repeatedly from a template.', a: ['AWS CloudFormation', 'AWS Artifact', 'AWS Snowball', 'Amazon Macie'], why: 'Infrastructure as code gives repeatability.' },
    { t: 1, q: 'A startup wants to avoid buying servers up front and only pay for what it uses.', a: ['Pay-as-you-go cloud pricing (OpEx)', 'Buying hardware (CapEx)', 'A colocation contract', 'An on-premises data center'], why: 'Cloud turns capital expense into operating expense.' }
  ],

  sorters: [
    {
      id: 'srm', t: 2, title: 'Shared responsibility', prompt: 'Shared responsibility model: who is responsible?', buckets: ['AWS', 'Customer'],
      items: [
        ['Physical security of data centers', 0, 'Security OF the cloud.'],
        ['Patching the guest OS on an EC2 instance', 1, 'You manage the guest OS on EC2.'],
        ['Replacing failed hardware in an Availability Zone', 0, 'AWS owns the hardware.'],
        ['Configuring security group rules', 1, 'Security IN the cloud.'],
        ['Managing IAM users and permissions', 1, 'Identity is your responsibility.'],
        ['The hypervisor and host virtualization layer', 0, 'AWS runs the infrastructure under EC2.'],
        ['Choosing to encrypt data in S3 and managing access to it', 1, 'You decide how to protect your data.'],
        ['Patching the database engine in Amazon RDS', 0, 'RDS is managed, so AWS patches the engine.'],
        ['Your application code and client-side data', 1, 'Always the customer.'],
        ['The global network that links Regions', 0, 'AWS owns the global infrastructure.'],
        ['Classifying data and deciding who can read it', 1, 'Data classification is yours.'],
        ['Power and cooling for data centers', 0, 'Facilities are AWS.'],
        ['Network ACL configuration', 1, 'You configure your VPC controls.'],
        ['The operating system under a Lambda function', 0, 'Serverless shifts more to AWS.']
      ]
    },
    {
      id: 'cat', t: 3, title: 'Service category', prompt: 'Which category does this service belong to?', buckets: ['Compute', 'Storage', 'Database', 'Networking'],
      items: [
        ['Amazon EC2', 0], ['AWS Lambda', 0], ['AWS Fargate', 0], ['AWS Elastic Beanstalk', 0],
        ['Amazon S3', 1], ['Amazon EBS', 1], ['Amazon EFS', 1], ['Amazon S3 Glacier', 1],
        ['Amazon RDS', 2], ['Amazon DynamoDB', 2], ['Amazon Redshift', 2], ['Amazon Aurora', 2], ['Amazon ElastiCache', 2],
        ['Amazon VPC', 3], ['Amazon Route 53', 3], ['Amazon CloudFront', 3], ['AWS Direct Connect', 3], ['Elastic Load Balancing', 3]
      ]
    },
    {
      id: 'price', t: 4, title: 'Pricing model', prompt: 'Which EC2 pricing model fits?', buckets: ['On-Demand', 'Reserved / Savings Plan', 'Spot'],
      items: [
        ['Unpredictable, short-term workload with no commitment', 0],
        ['A steady 24/7 database that will run for three years', 1],
        ['A fault-tolerant big data job that can stop and restart', 2],
        ['Testing a new app for a few days', 0],
        ['Baseline web servers needed all year', 1],
        ['Image rendering that tolerates interruption', 2],
        ['Committing to a consistent hourly spend for one year', 1],
        ['Up to 90% off, but AWS can reclaim the capacity', 2],
        ['Pay by the second with no long-term contract', 0]
      ]
    },
    {
      id: 'capex', t: 1, title: 'CapEx or OpEx', prompt: 'Capital expense or operating expense?', buckets: ['CapEx', 'OpEx'],
      items: [
        ['Buying servers for your own data center', 0], ['Paying per hour for EC2 instances', 1], ['Building a new data center', 0],
        ['A monthly cloud bill that varies with usage', 1], ['Depreciating hardware over several years', 0], ['Metered S3 storage charges', 1],
        ['A hardware refresh every four years', 0], ['Pay-as-you-go pricing', 1]
      ]
    }
  ],

  builds: [
    {
      t: 3, title: 'Global static website', brief: 'Serve a marketing site worldwide with low latency and almost no servers.',
      slots: [
        { label: 'DNS', a: ['Amazon Route 53', 'AWS Direct Connect', 'AWS KMS', 'Amazon SQS'], why: 'Route 53 maps the domain name to the site.' },
        { label: 'Content delivery', a: ['Amazon CloudFront', 'Elastic Load Balancing', 'AWS Snowball', 'Amazon Redshift'], why: 'CloudFront caches pages at edge locations.' },
        { label: 'Storage for HTML and images', a: ['Amazon S3', 'Amazon EBS', 'Amazon RDS', 'Amazon ElastiCache'], why: 'S3 is durable object storage for static assets.' }
      ]
    },
    {
      t: 3, title: 'Three-tier web application', brief: 'A web app must survive traffic spikes and keep customer records in a managed relational database.',
      slots: [
        { label: 'Traffic distribution', a: ['Elastic Load Balancing', 'AWS Artifact', 'Amazon Glacier', 'AWS Snowball'], why: 'The load balancer spreads requests across instances.' },
        { label: 'Compute that scales', a: ['EC2 with Auto Scaling', 'A single large EC2 instance', 'Amazon S3', 'AWS CloudTrail'], why: 'Auto Scaling adds and removes instances with demand.' },
        { label: 'Database', a: ['Amazon RDS (Multi-AZ)', 'Amazon S3 Glacier', 'AWS Snowball', 'Amazon Route 53'], why: 'RDS runs relational engines with managed failover.' },
        { label: 'Caching for hot reads', a: ['Amazon ElastiCache', 'AWS Direct Connect', 'AWS Shield', 'AWS Artifact'], why: 'ElastiCache keeps frequent results in memory.' }
      ]
    },
    {
      t: 3, title: 'Serverless thumbnail service', brief: 'Create a thumbnail whenever a user uploads a photo, with no servers to run.',
      slots: [
        { label: 'Upload storage', a: ['Amazon S3', 'Amazon EBS', 'Amazon Redshift', 'AWS Direct Connect'], why: 'Photos are objects, so S3 fits.' },
        { label: 'Event-driven code', a: ['AWS Lambda', 'Amazon EC2 running 24/7', 'AWS Snowball', 'Amazon Macie'], why: 'Lambda runs on the upload event.' },
        { label: 'Metadata store', a: ['Amazon DynamoDB', 'Amazon Redshift', 'AWS Direct Connect', 'Amazon EBS'], why: 'DynamoDB suits small key-value records at any scale.' },
        { label: 'Notify subscribers', a: ['Amazon SNS', 'AWS KMS', 'Amazon Athena', 'AWS Config'], why: 'SNS sends the notification.' }
      ]
    },
    {
      t: 2, title: 'Protect customer data', brief: 'Harden an application that stores personal data and must be auditable.',
      slots: [
        { label: 'Identity and permissions', a: ['IAM roles with least privilege', 'The root user for daily work', 'One shared admin password', 'Public S3 bucket access'], why: 'Roles and least privilege limit damage.' },
        { label: 'Encryption keys', a: ['AWS KMS', 'AWS Snowball', 'Amazon SNS', 'AWS Budgets'], why: 'KMS creates and manages keys.' },
        { label: 'Threat detection', a: ['Amazon GuardDuty', 'Amazon Route 53', 'AWS Pricing Calculator', 'Amazon Kinesis'], why: 'GuardDuty watches for malicious activity.' },
        { label: 'Audit trail of API calls', a: ['AWS CloudTrail', 'Amazon ElastiCache', 'AWS Direct Connect', 'Amazon Lightsail'], why: 'CloudTrail records who did what.' }
      ]
    },
    {
      t: 4, title: 'Cost-controlled batch analytics', brief: 'Run nightly interruptible analytics at the lowest cost, with visibility into spend.',
      slots: [
        { label: 'Compute pricing', a: ['Spot Instances', 'On-Demand Instances', 'Dedicated Hosts', 'Reserved Instances for 3 years'], why: 'Interruptible work suits Spot.' },
        { label: 'Spending alerts', a: ['AWS Budgets', 'AWS CloudTrail', 'AWS Artifact', 'Amazon Macie'], why: 'Budgets alerts on thresholds.' },
        { label: 'Cost analysis', a: ['AWS Cost Explorer', 'AWS Shield', 'Amazon Route 53', 'AWS Snowball'], why: 'Cost Explorer shows trends by service.' },
        { label: 'Cheap long-term storage for old results', a: ['Amazon S3 Glacier', 'Amazon EBS', 'Amazon ElastiCache', 'Amazon RDS'], why: 'Glacier is the low-cost archive tier.' }
      ]
    },
    {
      t: 1, title: 'Highly available and repeatable', brief: 'An application must tolerate failures, scale automatically and be rebuilt from code.',
      slots: [
        { label: 'Survive a data center failure', a: ['Multiple Availability Zones', 'One large instance in one AZ', 'A bigger EBS volume', 'Turning on MFA'], why: 'AZs are isolated failure domains.' },
        { label: 'Match capacity to demand', a: ['Auto Scaling', 'AWS Snowball', 'AWS Artifact', 'Amazon Macie'], why: 'This is elasticity.' },
        { label: 'Rebuild environments repeatably', a: ['AWS CloudFormation', 'Manual console clicks', 'AWS Budgets', 'Amazon SNS'], why: 'Templates give infrastructure as code.' }
      ]
    }
  ]
};
