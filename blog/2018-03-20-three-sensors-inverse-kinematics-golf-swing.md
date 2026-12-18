---
title: 'Three Sensors and a Golf Swing'
slug: three-sensors-inverse-kinematics-golf-swing
date: 2018-03-20
authors: [logicallymagic]
tags: [ai, golfcoach, biomechanics, inverse-kinematics]
image: /img/blog/three-sensors-inverse-kinematics-golf-swing.jpg
description: 'Imagine a golf coach always by your side, catching mistakes in real time with three tiny sensors. Here is how inverse kinematics reconstructs a full swing from hand, hip and shoulder.'
---

![Three Sensors and a Golf Swing](/img/blog/three-sensors-inverse-kinematics-golf-swing.jpg)

_Imagine having a golf coach always by your side at the driving range or on the course, assessing your movements, catching any mistake in real time, and suggesting how to improve your game._

The golf coach is a **non-intrusive AI system**. It adapts to your body's physics, captures and checks your moves every millisecond using three tiny sensors (hand, hip, shoulder), and provides real-time feedback through an earpiece or smart glasses.

<!-- truncate -->

## How it started

My very good friend Bruce Fleming, a keen golfer who cares a lot about precision — and Canadian CIO of the Year 2003 — was telling me how cool it would be to have a self-training golf system.

After a few pints (of Guinness), a few sensors, and some data mining and machine learning added to the mix: voilà! It seemed plausible.

The next step was to get the sensors ready; I could only trust my good old friend **Ian Caddy** for such a design, and count on his great expertise and advice on hardware architecture. Then it was time for the training data and analysis — impossible without the golf instructors and pros at **Thornhill Golf Club**, especially Todd McGrath, Jeremy Rivando, Grant McLeod, Jennifer Kimmons and Jeff Hammond. That is how it all began.

## The four layers

The platform is a combination of hardware (**BLE IMU sensors**), **inverse kinematics**, **machine learning**, and **cloud & data mining**.

### The sensors

Three coin-sized Bluetooth Low Energy sensors, measuring g-forces up to 30g and rotational acceleration up to 4000 degrees per second.

The sensors do a considerable amount of calculation before transmitting: sensor fusion and quaternions — increasing battery life. Sampling and transmission start as soon as the sensor detects a swing position and the sensor goes to sleep right after, so no unnecessary processing or transmission occurs.

### Inverse kinematics

The system creates multiple datasets from the measurements the sensors provide, then uses inverse kinematics techniques to recreate and analyse body movements.

We started with the **Jacobian inverse technique** and ended up using **analytical solutions**, since analytical solvers can be significantly faster than numerical solvers — and they provide more than one solution for a given end-effector pose.

A great open-source analytical solver is **IKFast**; another interesting approach is a method called **Sequential Retrieval**.

Being able to produce multiple solutions is not a nuisance in this problem; it is the point. A single hand position can be produced by many combinations of joint angles, and the system needs to reason about which are plausible and which fit the golfer's own movement.

### Machine learning

The model detects problems from the datasets and provides suggestions. Under the hood is a **Stochastic Continuous Time Recurrent Neural Network** (S-CTRNN). S-CTRNN uses a system of ordinary differential equations — as opposed to partial differential equations — to model the effect on a neuron of the incoming spike sequence.

We have not settled on the final model yet and are still looking for a better one — which is itself a useful honesty for an applied-ML product.

### Cloud and data mining

Every swing, pro or beginner, is classified under multiple categories (taxonomy tagging) and added to the database in the cloud. The machine learning algorithm mines the data, so the system becomes more accurate after every single swing.

## The problems we were trying to solve

Training with a pro is vital. But when practising on your own, getting real-time feedback can be the most challenging and frustrating part at times — and it gives rise to bad habits.

Training indoors or at the driving range is not the same as a real game situation. The current training methods of video-taping, split-screening, and frame-by-frame comparison with a professional are not suitable for everyone. And the most recent wave of golf simulator systems — cameras, radars, wearing a special suit that tracks your moves in a controlled environment — is quite intrusive and expensive.

Three sensors and no cameras is a direct response to those constraints. As a design principle: adoption is won or lost on friction, and the system that gets used is the one that asks the least of the golfer.

## What was already on the market

The short answer is: not what we needed.

There are a few products — Garmin's TruSwing or Zepp, for example — that provide raw data such as club angle and speed. In my opinion, providing such information is not very helpful: even if both a Ferrari and a Fiat Panda can travel at 100 km/h, that does not tell you anything about the quality of delivery.

We started by **focusing on "How" and "Why" questions rather than "What" questions**. Club speed is a "What" question. "Why don't I get to that speed?" and "How can I achieve it?" are the questions that matter.

In other words, it is about **mining the data as opposed to providing raw data** — in addition to taking into account the relationship and the timing between hip, shoulder and hand movements for better accuracy and a more personalised feedback for each golfer according to their physics.

## Why three points are enough

Three sensors do not measure every joint. They measure three positions over time — and a swing is a constrained motion. The constraints of the human body, plus the timing between hip, shoulder and hand, are enough to reconstruct a plausible kinematic chain.

That is the same reasoning that makes inverse kinematics useful in robotics, animation and clinical gait analysis: you do not instrument everything; you measure a few points and solve for the rest.

## Sources

- Original article: [A.I. Golf Coach | Serverless, Inverse Kinematics, Neural Network](https://www.linkedin.com/pulse/ai-golf-coach-inverse-kinematics-recurrent-neural-network-jahanzad) — Hamid Jahanzad, March 20, 2018
- Product documentation: [AI Golf Coach — inverse-kinematics RNN](/products/ai/golfcoach)
- Related: [Teaching a Neural Network to Read a Golf Swing](/blog/teaching-a-neural-network-to-read-a-golf-swing)
- Related: [Stochastic Continuous-Time Recurrent Neural Networks](/blog/stochastic-continuous-time-recurrent-neural-networks)
- logically MAGIC: [www.logicallymagic.com](https://www.logicallymagic.com/)
- logically MAGIC on GitHub: [github.com/logicallymagic](https://github.com/logicallymagic)
