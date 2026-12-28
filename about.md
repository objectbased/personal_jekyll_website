---
layout: default
title: About
permalink: /about/
description: An overview of my work in security platform engineering, log pipelines, and automation.
omit_profile_details: true
---

<div class="about-content">
<header class="page-header about-intro">
  <div class="about-greeting">
    <h1>Hi, I’m Alex.</h1>
    <button type="button" class="about-robot" aria-label="Make the robot wave">
      <span class="robot-art" aria-hidden="true">
        <span class="robot-head"></span>
        <span class="robot-body"></span>
        <span class="robot-arm-rest"></span>
        <span class="robot-arm"></span>
      </span>
    </button>
  </div>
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
    <h2 id="about-feature-title">From raw logs to useful signals</h2>
    <p>When a team needs a new source for monitoring, I start by asking what they need to see. That guides what to collect, where to send it, and how to group it with related data. I document the path so the next engineer knows where to look if a feed stops or the source format changes.</p>

    <figure class="pipeline-diagram">
      <figcaption>A typical logging workflow</figcaption>

      <div class="pipeline-steps" role="group" aria-label="Explore the logging stages" hidden>
        <button type="button" aria-pressed="false" aria-controls="pipeline-collect"><span aria-hidden="true">01</span>Collect</button>
        <button type="button" aria-pressed="false" aria-controls="pipeline-prepare"><span aria-hidden="true">02</span>Prepare</button>
        <button type="button" aria-pressed="false" aria-controls="pipeline-index"><span aria-hidden="true">03</span>Index</button>
        <button type="button" aria-pressed="false" aria-controls="pipeline-detect"><span aria-hidden="true">04</span>Detect</button>
      </div>

      <div class="pipeline-details" aria-live="polite">
        <div class="pipeline-detail" id="pipeline-collect">
          <h3>Collect events at the source</h3>
          <p>Use agents, APIs, or collectors to bring in the events needed for monitoring. Track which sources are expected to send data so a silent feed doesn’t go unnoticed.</p>
        </div>
        <div class="pipeline-detail" id="pipeline-prepare">
          <h3>Prepare events for consistent search</h3>
          <p>Parse timestamps, standardize common fields, and route events to the right destination. A consistent format makes it easier to search across systems and spot broken inputs.</p>
        </div>
        <div class="pipeline-detail" id="pipeline-index">
          <h3>Index and retain the data</h3>
          <p>Store events where teams can search them. Set access and retention based on who needs the data, how long investigations typically look back, and the cost of keeping it.</p>
        </div>
        <div class="pipeline-detail" id="pipeline-detect">
          <h3>Turn searchable events into alerts</h3>
          <p>Use the indexed data for detections, dashboards, and investigations. Track missing signals and noisy alerts, then use that feedback to improve what gets collected.</p>
        </div>
      </div>
    </figure>
  </section>

  <section class="about-contact" aria-labelledby="about-contact-title">
    <h2 id="about-contact-title">How I can help</h2>
    <p>I help teams make security platforms easier to operate, bring scattered data together, and turn recurring manual tasks into workflows someone else can run and maintain.</p>
  </section>
</div>
</div>
