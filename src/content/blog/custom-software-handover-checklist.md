---
title: "Custom Software Handover Checklist: What Your Business Should Receive Before Go-Live"
seo_title: "Custom Software Handover Checklist | RD Global Ventures"
meta_description: "A practical acceptance checklist for custom ERP, CRM, websites and internal apps—covering source access, deployment, data, security, recovery and support."
date: "2026-12-01"
excerpt: "A practical acceptance checklist for custom ERP, CRM, websites and internal apps—covering source access, deployment, data, security, recovery and support."
category: "Software & Technology"
author: "RD Global Ventures"
cover: "https://images.unsplash.com/photo-1573166717911-d3625658b6f7?auto=format&fit=crop&w=1600&q=85"
cover_alt: "Software professional reviewing a laptop at a bright modern workspace"
image_source_url: "https://unsplash.com/photos/woman-using-laptop-bVya-9G7iDg"
image_credit: "Christina @ wocintechchat.com M / Unsplash"
image_license: "Unsplash License — free to use under the published license terms"
image_license_url: "https://unsplash.com/license"
topic_cluster: "Custom software delivery and ownership"
primary_intent: "What should be included in a custom software project handover?"
audience_stage: "Consideration to implementation"
tags: ["Software Development", "Custom ERP & CRM", "Business Technology", "Project Delivery"]
featured: false
---

A custom software handover is complete when your team can **operate, maintain, recover and make informed changes to the system without depending on undocumented knowledge held by one person or supplier**. Source code matters, but it is only one part of the handover. You should also receive working deployment instructions, data documentation, access ownership, test evidence, security information, backup and recovery procedures, user guidance and a clear support arrangement.

This checklist applies to custom ERP and CRM platforms, business portals, websites, internal applications and workflow automation. The exact package depends on the contract and system risk, so agree the deliverables before development is finished—not during the final handover meeting.

## Why a handover needs more than a source-code folder

A system can appear to work on launch day and still be difficult to run. The original developer may know which environment variable is missing, how a nightly job is restarted, where a domain is registered or which integration account is about to expire. If that knowledge is not transferred, the business inherits avoidable operational risk.

A useful handover answers five questions:

1. **What has been delivered?** The modules, features, integrations and known limitations.
2. **How is it operated?** The routine tasks, deployment process, monitoring and support route.
3. **Who controls it?** The organisation's ownership or administrative access to repositories, domains, hosting, cloud accounts and third-party services, subject to the contract.
4. **How is it protected?** The security controls, data handling, backup arrangements and recovery process.
5. **How can it change safely?** The documentation, tests, dependencies and release process needed for future work.

## The 10-part software handover checklist

### 1. A verified inventory of what was delivered

Ask for a final scope register that maps each contracted requirement to its implementation and acceptance evidence. It should identify:

- Modules, pages, workflows and user roles included in the release
- Integrations and external services, including their business purpose
- Supported browsers, devices and operating environments where relevant
- Features deferred to a later phase
- Known defects, workarounds and agreed exclusions
- The production version or release identifier being handed over

Do not accept a broad statement such as “the ERP is complete” as the only evidence. A module-by-module register makes it easier to identify what was tested and what remains outside scope.

### 2. Repository access, source code and third-party components

If the agreement includes source-code delivery, confirm that the organisation has the access and rights specified in the contract. The handover should identify the repository, default branch, release tag, maintainers and process for approving future changes.

Request:

- Repository access for named company administrators
- A tagged copy of the delivered release
- Build instructions and a list of required tools
- A dependency or component inventory
- Licence information for third-party libraries, fonts, themes and other assets
- A record of any proprietary services or components that cannot be transferred

A repository link alone is not enough if the organisation cannot build the delivered version. Ask the supplier to demonstrate a clean build from the documented instructions. Have legal or procurement advisers review intellectual-property and licence questions against the signed agreement.

NIST's [Secure Software Development Framework (SP 800-218)](https://csrc.nist.gov/pubs/sp/800/218/final) provides a shared vocabulary for discussing secure development practices between producers and software purchasers. It is guidance, not a certification or proof that a particular product is secure.

### 3. Deployment and environment documentation

The business should know how the application moves from development to testing and production. Request a deployment runbook covering:

- Environment names and their purpose
- Build and release steps
- Configuration variables, with secret values kept in an approved secrets manager rather than copied into public documentation
- Database migration steps and rollback procedure
- Domain, DNS, hosting and certificate administration
- Scheduled jobs, queues, webhooks and background workers
- How to identify the currently deployed version

Ask the supplier to demonstrate a deployment using the runbook. Confirm that production credentials are held by authorised company administrators and that temporary supplier access can be revoked or reduced after acceptance.

### 4. Data model, migration and export

A business system stores operational knowledge. The handover should explain the main records, their relationships and the meaning of important fields.

Request a data dictionary, schema or equivalent model documentation. It should identify key entities such as customers, products, orders, invoices, appointments, users and approvals where they apply. Also request:

- Import and migration mappings
- Validation rules and mandatory fields
- Duplicate-handling rules
- Data export formats and a sample export
- Retention and deletion responsibilities
- Any data that remains in a third-party platform

If data was migrated, ask for reconciliation evidence: record counts, rejected rows, exceptions and the person who approved the final result. A successful import message does not prove that every important field was mapped correctly.

### 5. Security, access and privacy information

Ask for a practical description of authentication, role permissions, administrator accounts, audit logs and the process for changing access when staff leave or change roles. The supplier should also identify known security limitations and unresolved high-priority findings.

The package should explain how secrets are stored, how integrations authenticate, which services process business data and who is responsible for reviewing vendor terms. Do not request passwords or secret keys in a handover document. Transfer access through an approved secure process, then rotate credentials where appropriate.

For systems handling personal, financial, health or other sensitive information, obtain qualified privacy and security review before production use. A handover checklist does not replace a security assessment or legal review.

### 6. Test cases and acceptance evidence

Request the test plan and the results for the agreed acceptance criteria. Evidence may include:

- Functional tests for key user journeys
- Role and permission tests
- Integration and failure-path tests
- Data migration reconciliation
- Browser and device checks for a website
- User acceptance test outcomes
- Open defects, severity, workaround and owner

Make the business acceptance decision explicit. A list of passed tests is useful only when the tests correspond to the agreed scope and the business has reviewed the important workflows.

### 7. Monitoring, alerts and operational ownership

Document how the team will know when something stops working. Identify application logs, error reporting, service health checks, scheduled-job monitoring and alert recipients. Clarify which issues are handled by the business, the hosting provider or the development supplier.

The runbook should include a simple incident path: how to report a problem, what information to capture, who triages it and how users are informed. Avoid relying on an individual's personal inbox as the only support channel.

### 8. Backups and recovery

Ask what is backed up, how often, where backups are stored, how long they are retained and who can restore them. Most importantly, request evidence of a restore test.

Agree recovery objectives with the business owner and technical team. Recovery Point Objective (RPO) describes the amount of data loss the organisation is prepared to tolerate, while Recovery Time Objective (RTO) describes the target time to restore a service. These are business decisions, not numbers a supplier should invent on the client's behalf.

A backup that has never been restored is an untested assumption. Record the date and outcome of the most recent recovery exercise.

### 9. Administrator guides, user guides and training

Documentation should help the people who will actually use the system. Ask for separate guidance where necessary:

- Administrator tasks such as adding users, changing roles and managing settings
- Everyday workflows for staff
- Common errors and safe recovery steps
- Reports and dashboards, including the meaning of key metrics
- Training materials and a record of sessions completed

A short screen recording can support written instructions, but it should not be the only source of operational knowledge. Confirm that the organisation can update the documentation when workflows change.

### 10. Licences, support, warranty and exit arrangements

The final package should list recurring services, renewal dates, licence owners, support hours, escalation contacts and any third-party dependencies. Compare these with the commercial agreement.

Clarify what happens after the warranty or stabilisation period, how change requests are estimated, how urgent incidents are handled and what assistance is available if the business later changes suppliers. Confirm how data and deliverables will be returned or transferred under the contract.

## A practical acceptance register

Use a register like this during the handover meeting. The business owner should mark each item as accepted, outstanding or not applicable and record the evidence location.

| Deliverable | Acceptance evidence |
| --- | --- |
| Scope and release inventory | Signed-off module list and release identifier |
| Source and repository access | Company administrator can access the agreed repository and release tag |
| Deployment runbook | A second person can follow the documented deployment steps |
| Data documentation | Data dictionary, export sample and migration reconciliation |
| Security and access | Role matrix, account owners and known-issue register |
| Testing | Results mapped to agreed acceptance criteria |
| Monitoring and support | Alert test and named escalation route |
| Backup and recovery | Successful restore exercise and agreed recovery objectives |
| User documentation | Staff can complete priority tasks using the guides |
| Commercial and exit terms | Licence register and support/exit responsibilities reviewed |

## Red flags to resolve before sign-off

Pause acceptance if the only administrator account belongs to the supplier, production credentials are shared in a spreadsheet, the source repository cannot reproduce the release, the data cannot be exported, or no one can explain how to restore the service. Other warning signs include undocumented integrations, unresolved critical defects, missing licence information and support terms that differ from the contract.

Not every issue must block launch. Some may be accepted as documented exceptions with an owner, mitigation and target date. The important point is to make the risk visible and obtain the right approval.

## A focused handover meeting agenda

A 60–90 minute session can be useful when the documents are shared in advance. Review the release inventory, demonstrate the deployment and recovery process, walk through the data export, test a normal user journey, review open issues and confirm who owns each account. Finish with an action register rather than relying on meeting notes alone.

For wider planning, see our guides to [technology vendor selection](/blog/technology-vendor-selection), [business software integration](/blog/business-software-integration) and [role-based access controls](/blog/role-based-access-controls). RD Global Ventures also provides [software and technology development services](/services).

## Frequently asked questions

### Should a business always receive the source code?

Not automatically. The deliverables depend on the product model and signed agreement. For custom development, clarify repository access, ownership or licence rights, third-party components and exit arrangements before work begins. A SaaS subscription may provide configuration exports and data portability rather than the provider's source code.

### What if the supplier has not written documentation?

Ask for a documented handover plan and prioritise the information needed to operate, secure and recover the system. Record gaps and agree who will complete them. Do not treat verbal explanations as a permanent substitute for operational records.

### Is a user manual enough?

No. User guidance explains everyday tasks, but administrators also need deployment, access, data, monitoring, backup and support information. Technical teams need enough documentation to diagnose and safely change the system.

### When should handover happen?

Plan it as part of delivery, with documentation updated throughout development. Review the package during testing and complete the final acceptance against the agreed release, not after the original team has already moved on.

## Plan a handover your team can own

If you are commissioning a custom ERP, CRM, website or internal application—or preparing to take over a system built by another supplier—[contact RD Global Ventures](/contact) with the system type, modules involved and the handover stage you have reached. A first discussion can help identify the documentation, access and technical checks that deserve attention before the next release. You can also [start a WhatsApp conversation](https://wa.me/919998817831). No fixed timeline or scope can be confirmed without understanding the system and its existing agreement.
