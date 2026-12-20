---
title: "Anatomy of a kernel writeup"
date: 2026-12-20
categories: [method]
description: "The fixed structure every writeup here follows: reproduce, read the report, root-cause, state impact, disclose."
---

This first post is a template, not a finding. It lays out the shape every writeup on
this site follows, so the real ones are quick to write and easy to check. Nothing
below is a vulnerability — it's the method.

A good writeup isn't a story about cleverness. It's a short, checkable proof that a
rule the kernel depended on can be broken, written so a stranger can walk the same
path and reach the same line.

## The claim, in one line

Open with the invariant — the thing the code assumed was always true — and the one
condition that makes it false.

> Promise: this object is only freed after the last reference drops.
> Reality: path B drops its reference without the lock path A assumes.

## Reproduce

State the exact baseline so the result is reproducible, not anecdotal:

```text
tree:    linux-stable
tag:     v6.18.x        (record the precise tag)
config:  KASAN + KCSAN + the subsystem under test
host:    qemu-system-x86_64, -snapshot, gdb stub on :1234
```

Then the smallest trigger that makes the sanitizer speak.

## The report

Paste the sanitizer splat, trimmed to the frames that matter — the free, the use, and
the allocation. The addresses are noise; the call stacks are the evidence.

## Root cause

Walk from the splat to the source. Name the functions, quote the lines, and show *why*
the ordering the code assumed doesn't hold. This is the body — everything above exists
to make this section believable.

## Impact and limits

Say plainly what the bug gives an attacker and what it doesn't. A debug-only assertion
is not the same as a reachable corruption; don't inflate one into the other.

## Disclosure

A writeup goes up **only after** the report has run through the normal process and a
fix is public. No reproducer, no exploit, before then.

---

*Replace this post's body with a real one when the first finding is ready. Keep the
sections and the one-line claim.*
