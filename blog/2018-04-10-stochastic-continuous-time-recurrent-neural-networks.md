---
title: 'Stochastic Continuous-Time RNNs'
slug: stochastic-continuous-time-recurrent-neural-networks
date: 2018-04-10
authors: [logicallymagic]
tags: [ai, golfcoach, machine-learning, neural-networks]
image: /img/blog/stochastic-continuous-time-recurrent-neural-networks.jpg
description: 'A golf swing is a time series, not a frame. S-CTRNN models the motion with ordinary differential equations — and why a single-frame model fundamentally misses the sequencing.'
---

![Stochastic Continuous-Time RNNs](/img/blog/stochastic-continuous-time-recurrent-neural-networks.jpg)

A golf swing lasts about a second, and everything interesting about it is about timing: the order in which the hips, shoulders and hands fire, and how the transition flows into the downswing.

A model that sees one frame at a time cannot see any of that. That is why AI Golf Coach started from a **Stochastic Continuous Time Recurrent Neural Network** (S-CTRNN) rather than a frame classifier.

<!-- truncate -->

## Why a sequence model

A golf swing is a **sequence**. The important properties — x-factor, transition, release — are about timing and order, not about any single frame.

Single-frame analysis fundamentally misses this. A static image of a backswing tells you where the club is; it does not tell you whether the hips fired before the shoulders or whether the transition was rushed.

A **recurrent neural network** models the swing as a time series. It sees the sequence, captures the ordering, and learns how the movement evolves across the swing cycle. Because the model runs continuously, feedback arrives during the swing cycle rather than after a video review.

Recurrent networks are well suited to this because they maintain an internal state that flows from one time step to the next — which is exactly what a swing is. A feed-forward model sees each frame in isolation; a recurrent model sees the history of the swing so far.

The modern variants — LSTM and GRU — were designed to capture longer-range dependencies, which matters for a motion where the backswing sets up the downswing and the transition is where many faults originate.

## What "continuous time" changes

S-CTRNN is a particular kind of recurrent network, and the name is a fair description of its two departures from the standard model.

**Continuous time.** The model treats motion as a continuously evolving system rather than as a sequence of discrete frames. In our design, S-CTRNN uses a **system of ordinary differential equations** — as opposed to partial differential equations — to model the effect on a neuron of the incoming spike sequence.

That matters for motion measured at millisecond resolution: the body is not a frame sequence, and the model should not pretend it is.

**Stochastic.** The model includes a stochastic component, so it can represent the variability of human motion rather than only its average. Two swings by the same golfer are similar but not identical, and the model has to work on the variation, not just the mean.

The original article recorded the honest caveat: *"We haven't settled on the final model yet and are still looking for a better model."* That is worth keeping in any account of the system: S-CTRNN was the initial model for the machine learning layer, not a final verdict.

## Why ordinary differential equations

A neuron in a spiking sequence receives inputs over time. Modelling that as an ODE — a differential equation in one variable, time — is a way to let the neuron's state evolve smoothly with the input, rather than only changing at discrete timesteps.

The practical consequence is a model that responds to *when* an input arrives, not only to *what* arrived at a given step — which is the same property the golf application needs.

## What the model receives

The neural network does not see raw accelerometer data alone. It receives the datasets produced by the **inverse kinematics** layer — reconstructed joint angles, swing plane and timing — and detects problems from them.

The pipeline for a swing is therefore:

1. **Sensors** — three BLE IMU sensors capture hand, hip and shoulder motion, with sensor fusion and quaternions computed on the sensor.
2. **Inverse kinematics** — analytical solvers reconstruct the kinematic chain from the three points.
3. **Datasets** — joint angles, swing plane, sequencing and tempo, relative to the golfer's own optimal model.
4. **S-CTRNN** — a time-series model over those datasets, detecting problems and proposing suggestions.
5. **Feedback** — delivered during the swing cycle, through an earpiece or smart glasses.

## What the model learns that a threshold cannot

A rule can say "your hips should fire before your shoulders". A sequence model can say how far off the sequencing was and where in the swing the deviation began.

That is the difference between a measurement and a diagnosis, and it is why the "How" and "Why" questions were the design target from the start: club speed is a "What" question; "why don't I get to that speed" and "how can I achieve it" are the questions that need a model of the sequence.

## The honest limits

A model is not a coach. The system can show a golfer, precisely and consistently, what they are doing — which is what a good coach does anyway. It cannot make the golfer better by itself.

The value is in the precision and the immediacy: measuring what was previously felt, and delivering it while the golfer can still act on it.

## Sources

- Original article: [A.I. Golf Coach | Serverless, Inverse Kinematics, Neural Network](https://www.linkedin.com/pulse/ai-golf-coach-inverse-kinematics-recurrent-neural-network-jahanzad) — Hamid Jahanzad, March 20, 2018
- Product documentation: [AI Golf Coach — inverse-kinematics RNN](/products/ai/golfcoach)
- Related: [Three Sensors and a Golf Swing](/blog/three-sensors-inverse-kinematics-golf-swing)
- Related: [Teaching a Neural Network to Read a Golf Swing](/blog/teaching-a-neural-network-to-read-a-golf-swing)
- logically MAGIC: [www.logicallymagic.com](https://www.logicallymagic.com/)
- logically MAGIC on GitHub: [github.com/logicallymagic](https://github.com/logicallymagic)
