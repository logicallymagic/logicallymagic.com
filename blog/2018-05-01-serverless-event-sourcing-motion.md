---
title: 'Serverless Event Sourcing for Motion'
slug: serverless-event-sourcing-motion
date: 2018-05-01
authors: [logicallymagic]
tags: [ai, golfcoach, architecture, event-sourcing]
image: /img/blog/serverless-event-sourcing-motion.jpg
description: 'Every swing is an event. How a serverless architecture built on event sourcing in the cloud makes a coaching model improve with every swing a golfer takes.'
---

![Serverless Event Sourcing for Motion](/img/blog/serverless-event-sourcing-motion.jpg)

The golf coach is a **true serverless architecture**. It is built on the **event sourcing** concept, implemented over its cloud database, so every swing becomes part of an improving history.

That architectural choice deserves its own article — both for what it enables and for how it mirrors the other products in the portfolio.

<!-- truncate -->

## A swing is an event

If you wanted to record a golf swing in a database, the first instinct is a table of "swings" with columns for the result. That record tells you the latest state and throws away the history — and for a coaching system, the history is the value.

Event sourcing records each swing as an append-only event:

- **When** the swing happened.
- **Who** hit it — the golfer, their level, their history.
- **What the sensors measured** — three streams of motion, with fusion and quaternions computed onboard.
- **What the inverse kinematics reconstructed** — joint angles, swing plane, sequencing, tempo.
- **What the model diagnosed** — the categories and the suggestions.

Every swing, pro or beginner, is classified under multiple categories (taxonomy tagging) and added to the database in the cloud. The machine learning algorithm mines the data, so the system becomes more accurate after every single swing.

That is event sourcing applied to motion: the history is the system of record, and improvement is a property of keeping it.

## Why serverless fits this domain

The workload of a coaching system is bursty and individual. A golfer hits a bucket of balls after work; nothing else happens for a week. A driving range has dozens of golfers at the same time and then none.

Serverless is a good fit for that shape:

- **No server to idle** between sessions — compute runs when a swing arrives.
- **Scaling with the range, not with the month** — bursts of concurrent swings are absorbed.
- **Per-golfer isolation** — one golfer's model and history are independent of another's.
- **The database is the state** — the event log in the cloud is the source of truth, not a server's memory.

## The per-golfer model

Because each golfer's swings are events about that golfer, the system can build an individual model rather than a universal one.

That is the "your own optimal model" design choice: coaching against a generic professional's swing is often counterproductive, because bodies differ. Comparing a golfer to their own best movement focuses feedback on improvement.

With event sourcing, the individual model is derivable: take the golfer's event history, project it into their current model, and update it as new swings arrive. No separate model-storage ceremony is needed — the data is already there.

## What the sensors contribute to the event

The sensors do more than measure. The system captures and checks moves every millisecond, and the sensors make a considerable number of calculations before transmitting:

- **Sensor fusion** — combine readings into a coherent orientation.
- **Quaternions** — represent rotation without gimbal lock, in a form the pipeline can consume directly.
- **Swing detection** — sampling and transmission start as soon as the sensor detects swing position and go to sleep right after, so no unnecessary processing or transmission occurs.

Energy budget is a design requirement here: the events are only as good as the sensors' battery life.

## Architecture as a template

Strip out the golf and the architecture is a template for any applied-ML system on physical data:

| Layer | In AI Golf Coach | Reusable as |
|---|---|---|
| **Sensors** | Three BLE IMU sensors with onboard fusion | Any low-friction sensing hardware |
| **State estimation** | Inverse kinematics over three points | Inferring unmeasured state from few measurements |
| **Sequence model** | S-CTRNN over time-series datasets | Learning patterns in time-ordered data |
| **History** | Event-sourced swing log in the cloud | Reconstructable, improvable record |
| **Feedback** | Earpiece or smart glasses, real-time | Immediacy as a design goal |

The same architecture transfers to industrial monitoring, physical therapy, and human-factors engineering — wherever the question is what the body did, why, and how to do it better.

## The connection to the rest of the platform

Event sourcing is not a golf-specific pattern. It is the same discipline behind brokerPRIME — an append-only event log where recovery and audit are properties of the data model rather than of operations.

That is a recurring idea across the portfolio: the history is the truth, and the current state is a projection that can be rebuilt.

## Sources

- Original article: [A.I. Golf Coach | Serverless, Inverse Kinematics, Neural Network](https://www.linkedin.com/pulse/ai-golf-coach-inverse-kinematics-recurrent-neural-network-jahanzad) — Hamid Jahanzad, March 20, 2018
- Product documentation: [AI Golf Coach — inverse-kinematics RNN](/products/ai/golfcoach)
- Related: [CQRS and Event Sourcing in Practice](/blog/cqrs-and-event-sourcing-in-practice)
- Related: [Three Sensors and a Golf Swing](/blog/three-sensors-inverse-kinematics-golf-swing)
- logically MAGIC: [www.logicallymagic.com](https://www.logicallymagic.com/)
- logically MAGIC on GitHub: [github.com/logicallymagic](https://github.com/logicallymagic)
