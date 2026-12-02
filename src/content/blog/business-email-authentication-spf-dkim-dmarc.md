---
title: "SPF, DKIM and DMARC for Business Email: A Practical Setup Checklist"
seo_title: "SPF, DKIM & DMARC: Business Email Setup Checklist"
meta_description: "Learn how SPF, DKIM and DMARC work together, inventory business email senders and move from monitoring to enforcement without disrupting legitimate mail."
date: "2026-12-02"
excerpt: "A practical guide to authenticating business email from websites, CRMs, newsletters and other platforms—without locking out legitimate senders."
category: "IT & Business Technology"
author: "RD Global Ventures"
cover: "https://images.unsplash.com/photo-1758876017801-f5a892ee460a?auto=format&fit=crop&w=1600&q=85"
cover_alt: "Business professional working on a laptop in a modern office"
tags: ["Email Security", "Domain Management", "IT Infrastructure", "Business Technology"]
primary_search_intent: "How should a business configure SPF, DKIM and DMARC for its email domain?"
audience_stage: "Consideration and implementation"
topic_cluster: "Business domain trust and email security"
image_source_url: "https://unsplash.com/photos/woman-working-on-a-laptop-in-a-modern-office-WrlIRaC9t-A"
image_credit: "Vitaly Gariev"
image_license: "Unsplash License"
image_license_url: "https://unsplash.com/license"
source_name: "Google Email sender guidelines"
source_url: "https://support.google.com/mail/answer/81126"
source_urls:
  - "https://support.google.com/mail/answer/81126"
  - "https://www.rfc-editor.org/rfc/rfc7208"
  - "https://www.rfc-editor.org/rfc/rfc6376"
  - "https://www.rfc-editor.org/rfc/rfc9989"
  - "https://www.rfc-editor.org/rfc/rfc9990"
  - "https://www.rfc-editor.org/rfc/rfc9991"
  - "https://www.ftc.gov/business-guidance/small-businesses/cybersecurity"
featured: false
---

Business email authentication helps receiving mail systems check whether a message claiming to come from your company domain is authorised. For most organisations, the practical approach is to inventory every service that sends email, configure SPF and DKIM for those services, publish a DMARC policy in monitoring mode, review the reports, and only then consider stricter enforcement. The sequence matters: an incomplete sender inventory can cause a legitimate invoice, website enquiry notification or customer email to fail when a policy is tightened.

SPF, DKIM and DMARC are complementary DNS-based controls. They help reduce domain spoofing, but they do not encrypt email, prove that a message's content is truthful, stop lookalike domains, or guarantee inbox placement. Authentication is one part of a responsible email and brand-trust programme.

## Why a business domain needs email authentication

A customer may receive messages from several systems that use the same visible company domain: employee mailboxes, website forms, a CRM, an ERP, an invoicing platform, a helpdesk, a recruitment tool and a marketing service. Each service may use a different sending infrastructure.

Without a clear policy, an attacker may try to impersonate the domain in phishing or payment-diversion messages. At the same time, an organisation can accidentally create its own delivery problems by authorising one provider but forgetting another. The [Federal Trade Commission's small-business cybersecurity guidance](https://www.ftc.gov/business-guidance/small-businesses/cybersecurity) explains how email authentication helps make domain spoofing harder and why configuration should be handled carefully.

A useful starting question is not simply, "Do we have an SPF record?" It is, "Can we identify every system that sends mail using our domain, who owns it, and how its messages authenticate?"

## SPF, DKIM and DMARC: what each control does

| Control | What it checks | What the business maintains |
| --- | --- | --- |
| SPF | Whether the sending host is authorised for the relevant SMTP envelope domain | A DNS TXT policy listing approved sending sources |
| DKIM | Whether a message carries a valid signature associated with a signing domain | A public key in DNS and a private signing key managed by the mail provider |
| DMARC | Whether SPF or DKIM authentication aligns with the domain visible in the From address, and what policy/reporting preference applies | A DMARC DNS TXT record, reporting destination and policy decisions |

### SPF: list authorised sending services

Sender Policy Framework (SPF) allows a domain owner to publish which hosts are authorised to send mail using a domain in the SMTP envelope identity. The protocol is defined in [RFC 7208](https://www.rfc-editor.org/rfc/rfc7208).

SPF does not directly authenticate the human-readable From address a recipient sees. This distinction matters when a business sends mail through a third-party platform: the envelope domain checked by SPF may differ from the visible From domain. DMARC alignment is designed to address that gap.

Practical SPF checks:

- Identify every approved provider before changing the record. Include employee mail, website notifications, CRM and ERP alerts, billing, support, recruitment and subscribed marketing messages where they use the domain.
- Maintain one SPF policy record for each relevant domain name. Publishing multiple SPF records for the same name can produce a permanent SPF error.
- Ask each provider for its current, documented DNS instructions. Do not copy an old record from a previous vendor or add a guessed IP address.
- Keep the record within the SPF DNS-query limit. RFC 7208 limits DNS-query-causing mechanisms and modifiers to ten during an SPF evaluation; nested provider includes can consume that allowance.
- Remove a sender only after confirming it is no longer used and checking the impact with the provider or mail administrator.

An SPF record is not a general list of every server owned by a company. It is a policy for the relevant sending identity. Keep a record of why each provider is included and who is responsible for it.

### DKIM: let receiving systems verify a message signature

DomainKeys Identified Mail (DKIM) adds a cryptographic signature to outgoing email. A receiving system can retrieve the corresponding public key from DNS and use it to verify the signature. The signing domain is identified in the message's DKIM signature. The protocol is described in [RFC 6376](https://www.rfc-editor.org/rfc/rfc6376).

In a typical hosted email setup, the provider generates or manages the signing key and supplies a DNS record to publish. The business should:

1. Enable DKIM signing for each service that sends as the business domain.
2. Publish the exact selector and public-key record supplied by that provider.
3. Confirm that the provider signs messages using a domain that can align with the visible From domain for DMARC.
4. Follow the provider's key-rotation and retirement instructions.
5. Never place a private DKIM key in a public repository, website source file or support ticket.

A message can have a valid DKIM signature but still fail DMARC if the signing domain does not align with the visible From domain. A green "DKIM pass" result alone is therefore not the whole test.

### DMARC: connect authentication to the visible From address

Domain-based Message Authentication, Reporting and Conformance (DMARC) uses SPF and DKIM results and checks whether at least one passing authentication method aligns with the domain shown in the message's From address. It also lets a domain owner publish a preference for handling messages that fail DMARC and request reports about authentication activity.

The current DMARC base specification is [IETF RFC 9989, published in May 2026](https://www.rfc-editor.org/rfc/rfc9989). The related current specifications cover [aggregate reporting in RFC 9990](https://www.rfc-editor.org/rfc/rfc9990) and [failure reporting in RFC 9991](https://www.rfc-editor.org/rfc/rfc9991). These documents supersede the earlier RFC 7489 framework.

DMARC policies commonly use three dispositions:

- **p=none**: request monitoring and reporting without asking receivers to change handling because of the DMARC policy.
- **p=quarantine**: ask receivers to treat failing messages as suspicious, subject to their own handling decisions.
- **p=reject**: ask receivers to reject messages that fail DMARC, again subject to receiver policy and other signals.

For a business that has not yet mapped all senders, monitoring is normally the safer starting point. RFC 9989 explains that a domain owner usually begins with p=none so reports can reveal overlooked servers and third-party sending arrangements before enforcement is considered.

An illustrative monitoring record for a fictional domain is:

`v=DMARC1; p=none; rua=mailto:dmarc-reports@example.com`

This is an example, not a record to paste blindly. Replace the example domain and mailbox, confirm that the mailbox or reporting service is ready to receive and protect reports, and follow your DNS provider's instructions for the exact record format.

## A practical implementation sequence

### 1. Build a complete sender inventory

Start with a simple register. Ask each department which applications send messages to customers, suppliers, employees or prospects. Include systems that are easy to overlook:

- Employee mailboxes and shared mailboxes
- Website contact, enquiry, password-reset and form notifications
- CRM follow-ups and sales notifications
- ERP invoices, order updates and approval alerts
- Ecommerce receipts, shipping and returns messages
- Marketing newsletters and subscription campaigns
- Helpdesk, appointment, recruitment and document-signing platforms

For each sender, record the business owner, technical contact, sending domain, provider, purpose, whether it sends directly or through a relay, and the provider's SPF/DKIM setup instructions. Do not put credentials, private keys or customer data in this register.

### 2. Confirm the visible From address and alignment

For every mail stream, inspect a real test message. Record the visible From domain, the SPF-authenticated envelope domain and the DKIM signing domain. DMARC needs a passing SPF or DKIM result that aligns with the visible From domain.

This is why simply adding every provider to SPF is not enough. A provider may pass SPF for its own bounce domain while the message's visible From address uses your business domain. In that case, DKIM signing with an aligned domain may be the appropriate route, subject to the provider's supported configuration.

### 3. Configure SPF and DKIM with each provider

Use current vendor documentation and make DNS changes through the person or service responsible for the domain. Check for existing records before adding anything. Avoid duplicate SPF records, unverified includes, stale IP addresses and copied DKIM selectors.

If a website form sends notifications, use an authorised mail service configured for the domain. A useful pattern is to send from a controlled address on the business domain and put the visitor's address in Reply-To after validation. Do not impersonate the visitor by placing their address in the From field; that can conflict with domain authentication and creates a confusing trust signal.

For background on protecting the information collected through website forms, see the related guide to [secure enquiry form planning](/blog/secure-enquiry-forms).

### 4. Publish DMARC in monitoring mode

After SPF and DKIM are configured for known senders, create a DMARC record with p=none and an aggregate-report destination. Confirm who will review the reports, how often they will be checked, and how unexpected senders will be investigated.

Aggregate reports are generally machine-readable XML and show authentication results and sending patterns. They are not a ready-made list of every employee or every message. Use a suitable reporting tool or a defined analysis process rather than assuming that a mailbox full of XML is being monitored.

Treat reports as operational data. The IETF's [RFC 9991 failure-reporting specification](https://www.rfc-editor.org/rfc/rfc9991) notes that per-message failure reports can include message headers and sometimes message content that may contain personal information. Request detailed failure reports only when there is a clear diagnostic need and appropriate privacy and access controls. Aggregate reporting is usually the more proportionate starting point.

### 5. Investigate failures before enforcing a policy

Review reports over a period that captures normal business cycles, including recurring invoices, newsletters, monthly statements and automated notifications. For each unexpected source, decide whether it is:

- A legitimate provider that has not been configured correctly
- An authorised service using an unaligned domain
- A legacy platform that should be retired
- An unknown source that needs investigation

Do not authorise a source just because it appears in a report. Confirm its business owner and provider first. Equally, do not block a source solely because it is unfamiliar; it may be an old but still important system.

### 6. Move to enforcement only when evidence supports it

When legitimate sending sources are understood and consistently pass aligned authentication, the domain owner can consider moving from p=none to p=quarantine and, when appropriate, p=reject. Make changes deliberately, document the decision and keep monitoring after each change.

There is no universal number of days that makes enforcement safe. The right observation period depends on mail volume, seasonal activity, third-party systems, forwarding patterns and the organisation's tolerance for disruption. A domain with occasional but critical invoice or clinical notifications needs a different review plan from a domain used only for routine newsletters.

## Gmail sender requirements: what businesses should know

Google's published [Email sender guidelines](https://support.google.com/mail/answer/81126) apply to messages sent to personal Gmail accounts. They distinguish requirements for all senders from additional requirements for bulk senders.

Google states that all senders to personal Gmail accounts must set up SPF or DKIM, use TLS for transmission, maintain valid forward and reverse DNS for sending infrastructure, follow message-format requirements and keep spam rates below its stated threshold. For senders sending more than 5,000 messages per day to Gmail accounts, Google requires SPF, DKIM and DMARC, with alignment between the visible From domain and either the SPF or DKIM domain. Marketing and subscribed messages must also support one-click unsubscribe and include a clearly visible unsubscribe link.

These are Gmail's published requirements, not a complete statement of every mailbox provider's rules or every legal obligation. Check the current provider guidance for the services and recipient markets your organisation actually uses.

## Common mistakes that create avoidable email problems

- **Adding a second SPF record:** consolidate the authorised mechanisms into the existing policy rather than publishing multiple SPF policies at the same name.
- **Forgetting a website or CRM sender:** include low-volume transactional messages, not only employee mail and newsletters.
- **Confusing SPF pass with DMARC pass:** check alignment with the visible From domain, not only the raw SPF result.
- **Enforcing too early:** a strict policy can affect legitimate systems that were not included in the initial inventory.
- **Treating authentication as a deliverability guarantee:** sender reputation, recipient engagement, message quality, list permission, infrastructure and provider filtering also affect delivery.
- **Ignoring report privacy:** restrict access to reports and avoid collecting detailed failure reports without a clear purpose and controls.

## Business email authentication checklist

- [ ] Identify every application and provider that sends using the business domain.
- [ ] Assign an owner and technical contact to each sending service.
- [ ] Confirm the visible From domain, SPF identity and DKIM signing domain.
- [ ] Check for existing SPF records before editing DNS.
- [ ] Keep SPF within the RFC 7208 DNS-query limit.
- [ ] Enable DKIM with each provider and protect private signing keys.
- [ ] Publish a DMARC monitoring record with a controlled aggregate-report destination.
- [ ] Review reports and resolve legitimate alignment failures.
- [ ] Test website forms, CRM messages, ERP notifications, invoices and marketing mail.
- [ ] Approve any move to quarantine or reject only after the evidence and business impact have been reviewed.

## Frequently asked questions

### Do SPF, DKIM and DMARC do the same thing?

No. SPF checks whether a sending host is authorised for an SMTP envelope identity. DKIM verifies a message signature associated with a signing domain. DMARC checks whether SPF or DKIM passes and aligns with the visible From domain, then communicates a policy and reporting preference.

### Does every small business need all three?

Google recommends that senders use SPF, DKIM and DMARC, and its published requirements for bulk senders to personal Gmail accounts require all three. Even where a particular recipient provider has a narrower minimum, deploying the full set is a sensible domain-protection practice when it can be configured and monitored correctly.

### Will DMARC make every email reach the inbox?

No. Authentication helps receiving systems assess whether mail is authorised, but it does not guarantee inbox placement. Reputation, message content, recipient consent, engagement, sending behaviour and receiver-specific filtering also matter.

### Can a business publish p=reject immediately?

That is risky if all legitimate senders have not been identified and tested. Begin with monitoring, review the results, fix alignment problems, and consider enforcement only when the organisation understands which mail streams will be affected.

### What should happen when a third-party CRM sends email for the company?

Use the CRM provider's supported domain-authentication setup. Confirm the provider's SPF instructions, enable DKIM, check alignment with the visible From address and test real messages. Add the CRM to the sender inventory so future provider or domain changes do not silently break authentication.

### Who should manage these DNS changes?

The domain owner should assign a person with appropriate DNS and email-administration access, working with the mail provider or a qualified IT service partner. Keep an approval trail and a rollback plan. Never share passwords or private signing keys in an article, public issue or general enquiry form.

## How RD Global Ventures can help

RD Global Ventures works across business technology, website development, software and digital systems, AI-enabled automation, ERP and CRM, digital marketing and brand building. A domain-authentication review can begin by mapping the services that send mail, checking the existing DNS configuration, identifying gaps between website and business-system notifications, and preparing a staged remediation plan with the relevant providers.

If your organisation wants help coordinating that review, [contact RD Global Ventures](/contact) and describe the domain, the email platforms in use and the business systems that send customer messages. The initial discussion can clarify the scope, responsible administrators and records to review. Do not submit account passwords, private keys or customer message contents. You can also explore the company's [technology and digital services](/services).

*Editorial note: This article is general technical information, not a substitute for provider-specific configuration instructions or a security assessment. DNS and mail-platform changes should be reviewed by the authorised domain and email administrators before publication or enforcement.*
