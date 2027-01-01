---
title: "One Page for Every Legal Entity"
date: 2026-12-31T09:00:00Z
draft: false
categories: ["comp-science"]
tags: [dashboard, legal-entity, intragroup, ring-fenced-banking, large-exposures, synthetic-data]
description: "The Pearl Delta dashboard is now a small website for everything intragroup: entity pages, limits, regulatory guidance and an audit of which rule applied when. With a QR code to open it."
showToc: false
cover:
  image: ""
  alt: ""
  caption: ""
---

The [dashboard for a bank that does not exist](/blog/comp-science/a-dashboard-for-a-bank-that-does-not-exist/)
has grown into a small website about one subject: what the companies of a banking
group owe each other, and which rules apply. The bank, its people and its
numbers are still made up. The regulations are real.

**Scan to open it on another phone or computer:**

<a href="/html/virtual-bank-dashboard/index.html"><img src="/images/virtual-bank-qr.svg" alt="QR code that opens the Pearl Delta intragroup website" width="320" height="320" style="background:#fff;border-radius:8px;max-width:100%"></a>

[Open the website](/html/virtual-bank-dashboard/index.html) · [Show only the QR code](/images/virtual-bank-qr.svg)

What is new:

- **A page for each legal entity**: what it is for, what it does, when it
  started, and its ten largest hard and soft limits with other group companies.
- **A page for each limit**: what it is for, which desk runs it, and who answers
  for it. These are often three different things. Treasury runs many intragroup
  limits as agent for the company that carries the risk.
- **Places for the people responsible**. The relationship managers and credit
  officers are obvious fakes. Other roles are left empty, ready for real data.
- **A limits diagram with the holding company around it**, since everything
  consolidates there. A second view splits it by type of intragroup relationship.
- **A short guide to each view**, linked from the top of every page.
- **Regulatory guidance** on applying the rules to a limit, with arm's length
  dealing across the ring fence covered in most detail.
- **What changed**: pick an earlier date with a slider, and see what moved and what
  needs attention. Every figure shows the date it describes, because loans are often
  only updated at month end.
- **Capital over time**: capital by type since 2000, and the total in today's prices
- **Risk appetite**: how much each bank lends to its own group, beside the limit
  its board chooses and the higher cap the regulations set. The appetite figures
  are examples.
- **Branches**, shown or hidden with one switch. A branch is the legal entity
  itself in another place, so it is never drawn as a company of its own.
- **A regulation audit**: pick a date and see which rules applied, with the
  source and evidence for each.

The guidance was read at source and written with an AI assistant. No lawyer has
reviewed it, and it is not legal advice.

The design is meant to be reused: a bank would keep the pages and the Python
behind them, and swap the made-up data for feeds from its own systems.
