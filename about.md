---
layout: default
title: About
permalink: /about/
description: An overview of my work in security platform engineering, log pipelines, and automation.
omit_profile_details: true
---

<header class="page-header about-intro">
  <h1>Hi, I’m Alex.</h1>
  <p>I work on the systems behind security operations. That means keeping monitoring platforms reliable, getting logs into a form people can use, and automating the work that keeps those systems running.</p>
</header>

<dl class="quick-facts" aria-label="Impact metrics">
  <div class="quick-fact">
    <dt>$1.6M+</dt>
    <dd>Fraud prevented</dd>
  </div>
  <div class="quick-fact">
    <dt>10K+</dt>
    <dd>Daily active platform users</dd>
  </div>
  <div class="quick-fact">
    <dt>100TB+</dt>
    <dd>Processed daily through data pipelines</dd>
  </div>
</dl>

<div class="page-copy">
  <section class="about-work" aria-labelledby="about-work-title">
    <h2 id="about-work-title">What I work on</h2>
    <div class="about-work-grid">
      <div>
        <h3>Platform engineering</h3>
        <p>I’ve built and operated distributed logging platforms in data centers and in the cloud, including migrations between the two. I keep configuration in version control and write down how systems fit together so other engineers can deploy changes and troubleshoot problems.</p>
      </div>
      <div>
        <h3>Data pipelines</h3>
        <p>I work with teams to bring logs in through standard collectors, APIs, and custom inputs. Once the data is flowing, I route and organize it so teams can search across sources, build detections, and report on what they find.</p>
      </div>
      <div>
        <h3>Security automation</h3>
        <p>I use Ansible and Python to make administration and incident response more repeatable. That includes turning recurring setup tasks into playbooks, building scripts for routine response steps, and helping teams learn how to use the monitoring tools they depend on.</p>
      </div>
    </div>
  </section>

  <section class="about-feature" aria-labelledby="about-feature-title">
    <div>
      <h2 id="about-feature-title">From raw logs to useful signals</h2>
      <p>When a team needs a new source for monitoring, I start by asking what they need to see. That guides what to collect, where to send it, and how to group it with related data. I document the path so the next engineer knows where to look if a feed stops or the source format changes.</p>
    </div>

    <figure class="about-flow">
      <figcaption>A typical logging workflow</figcaption>
      <ol role="list">
        <li>Collect events from source systems</li>
        <li>Route and prepare the data</li>
        <li>Use it for search, alerts, and reports</li>
      </ol>
    </figure>
  </section>

  <section class="about-contact" aria-labelledby="about-contact-title">
    <h2 id="about-contact-title">How I can help</h2>
    <p>I help teams make security platforms easier to operate, bring scattered data together, and turn recurring manual tasks into workflows someone else can run and maintain.</p>
  </section>
</div>
