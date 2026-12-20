---
layout: page
title: About
subtitle: Systems security & Linux-kernel vulnerability research.
permalink: /about/
---

I'm **dojut** — a senior software engineer and **independent vulnerability
researcher**. I have a strong C/C++, Rust, assembly, and reverse-engineering
background, and I work in the open: vulnerability reports, reproducers, and writeups
go out only after the normal disclosure process, never before a fix is public.

<div class="contact-actions">
  <a class="btn btn-primary" href="https://github.com/{{ site.github_username }}" target="_blank" rel="me noopener">{% include icon-github.html %}<span>GitHub</span>{% include icon-arrow-up-right.html %}</a>
  {%- if site.x_username %}
  <a class="btn" href="https://x.com/{{ site.x_username }}" target="_blank" rel="me noopener">{% include icon-x.html %}<span>X / @{{ site.x_username }}</span>{% include icon-arrow-up-right.html %}</a>
  {%- endif %}
</div>

My research focuses on memory-safety and concurrency vulnerabilities: how an invariant
the kernel relies on gets broken, and how to prove it from a sanitizer report down to
the exact source line.

## Focus

<div class="focus-grid">
  <div class="focus-card">
    <span class="focus-num">01</span>
    <h3>Memory safety</h3>
    <p>Linux-kernel use-after-free and out-of-bounds vulnerabilities, from discovery through root cause and a reliable reproducer.</p>
  </div>
  <div class="focus-card">
    <span class="focus-num">02</span>
    <h3>Concurrency</h3>
    <p>Data races, lifetime mistakes, and timing-dependent states that break kernel assumptions.</p>
  </div>
  <div class="focus-card">
    <span class="focus-num">03</span>
    <h3>Root-cause analysis</h3>
    <p>KASAN and KCSAN reports reduced to the exact source lines and the invariant that failed.</p>
  </div>
  <div class="focus-card">
    <span class="focus-num">04</span>
    <h3>Tools &amp; systems</h3>
    <p>Fuzzing and triage with KASAN, KCOV, and syzkaller; C, Rust, x86-64 assembly, and reverse engineering.</p>
  </div>
</div>

<!--
  The lists below start EMPTY on purpose. Add only your OWN verified, disclosed work,
  one real entry at a time — never a placeholder, never a borrowed CVE. Uncomment a
  line when you have the first real one; delete a section until it has an entry.
-->

## Research record

<div class="record-list">
  <div class="record-row">
    <span class="record-label">Reports</span>
    <span class="record-value">None published yet.</span>
  </div>
  <div class="record-row">
    <span class="record-label">Awards</span>
    <span class="record-value">None yet.</span>
  </div>
  <div class="record-row">
    <span class="record-label">Talks</span>
    <span class="record-value">None yet.</span>
  </div>
</div>
