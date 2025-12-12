# Web Application Performance Testing of Sooka.my using K6

**Course:** ITT440 - Network Programming  
**Assignment:** Individual Assignment - Comprehensive Web Application Performance Testing & Analysis  
**Student Name:** Ikmal Bin Johari  
**Student ID:** 2022491196  
**Group:** NBCS2555A  
**Lecturer:** Sir Shahadan Bin Saad

## 1. Introduction

The objective of this project is to analyze the performance and stability of **Sooka.my**, a Malaysian streaming platform, under different traffic conditions. For streaming services, maintaining low latency is critical; even small delays can cause buffering and user frustration.

To evaluate the system, I designed and executed three specific performance tests:

1.  **Scalability Test:** Ramping up to 30 concurrent users to verify the site performs well under normal daily load.
2.  **Stress Test:** Pushing the load to 150 users to identify the system's limits and measure how much it slows down.
3.  **Spike Test:** Simulating a sudden surge (0 to 150 users in 60 seconds) to replicate a "live event" scenario, such as live football match.

**Hypothesis:**
I predict that Sooka.my will perform optimally during the **Scalability** test (sub-500ms response). However, during **Stress** and **Spike** tests, I expect the response time to increase significantly (latency), though the server should remain stable without crashing.

## 2. Tool Selection

For application performance testing, I chose **K6** tool because of the following reasons:
* **Efficiency:** K6 is a lightweight CLI tool written in Go. It consumes minimal system resources, which is essential for generating high user load from a Virtual Machine with limited specifications (1 vCPU, 2GB RAM).
* **Scripting:** K6 utilizes standard ES6 JavaScript for test scenarios. This allows for clean, modular code that is easy to write and maintain compared to GUI-based tools.
* **Protocol Support:** k6 natively supports HTTP/2, which is the standard protocol used by modern streaming platforms like Sooka.my, ensuring accurate traffic simulation.

## 3. Test Environment Setup

The tests were conducted in a controlled virtualized environment to ensure consistent results.

**System Specifications:**
* **Host:** VirtualBox VM running Ubuntu 20.04 LTS.
* **Hardware:** 1 vCPU Core, 2GB RAM, 25GB Storage.
* **Network:** Unifi Home Fibre connection to simulate a real-world user.
    * **Ping:** 5 ms (Low latency)
    * **Speed:** 63.9 Mbps Download / 32.0 Mbps Upload

**Architecture of Network Flow Diagram:**
The diagram below illustrates how the test traffic flows from my local VM to the target server:

```mermaid
graph LR
    A["User (VirtualBox/Ubuntu)"] -- k6 Script --> B("Router / Unifi Network")
    B -- HTTP Requests --> C{"Sooka.my Server"}
    C -- "200 OK / Latency Data" --> B
    B -- "JSON Metrics" --> A
    style A fill:#f9f,stroke:#333,stroke-width:2px
    style C fill:#bbf,stroke:#333,stroke-width:2px
```

## 4. Methodology

I created three separate scripts to target specific performance behaviors:

* **Scalability Test (scalability.js)**: A slow ramp-up to 30 users to mimic organic traffic growth.

* **Stress Test (stress.js)**: A heavy load test pushing to 150 users to find the application's "breaking point" where latency becomes unacceptable.

* **Spike Test (spike.js)**: A sudden jump from 0 to 150 users to simulate a flash crowd.

## 5. Results & Data Analysis

This section presents the actual data collected from the tests, focusing on Response Time and Error Rates.

### 5.1 Test Scenario 1: Scalability (Baseline)
* **Objective:** Determine stability under normal load (30 users).
* **Result Data:**
    * **Average Response Time:** 201.51 ms
    * **95th Percentile (p95):** 396.01 ms
    * **Error Rate:** 0.00%

* **Interpretation:** The application demonstrated exceptional performance. With an average response time of ~200ms, the user experience is "instant." The 0% error rate confirms the server handles standard traffic effortlessly.

* **Evidence:**

![Scalability Result](scalability1.png)

![Scalability Result](scalability2.png)

### 5.2 Test Scenario 2: Stress Test (Load vs Latency)
* **Objective:** Push system to 150 users to measure degradation.
* **Result Data:**
    * **Average Response Time:** 1.47 s
    * **95th Percentile (p95):** 4.66 s
    * **Error Rate:** 0.00%

* **Interpretation:** This test revealed a clear correlation between load and latency. As traffic increased to 150 users, the response time slowed down by 630% (from 0.2s to 1.47s). However, crucially, the application did not crash. It prioritized stability over speed.

* **Evidence:**

![Stress Result](stress1.png)

![Stress Result](stress2.png)

### 5.3 Test Scenario 3: Spike Test (Sudden Surge)
* **Objective:** Simulate a 0-to-150 user surge in 60 seconds.
* **Result Data:**
    * **Average Response Time:** 1.12 s
    * **95th Percentile (p95):** 3.65 s
    * **Error Rate:** 0.00%

* **Interpretation:** The system handled short bursts better than sustained stress. The average response time (1.12s) was faster than the stress test, proving that Sooka can absorb sudden shocks without failing.

* **Evidence:**

![Stress Result](spike1.png)

![Stress Result](spike2.png)

### 5.4 Data Visualization ###
The chart below summarizes how response time increases as we add more users:

![Response Time Comparison Chart](chart.png)


## 6. Recommendations
Based on the latency observed during the Stress Test (1.47s), I recommend the following optimizations:

* **Content Delivery Network (CDN):** Offload static assets to edge servers to reduce the load on the main server.

* **Database Caching:** Implement caching (e.g., Redis) for frequent queries to prevent the response time from jumping to 4 seconds during peak hours.

* **Auto-Scaling:** Configure the cloud infrastructure to add more server instances automatically when latency exceeds 1.0 second.

## 7. Conclusion
The performance audit of Sooka.my confirms that the platform is highly robust. Across all three test scenarios—including a 500% load increase—the system maintained a 0.00% error rate. While the site does slow down significantly under heavy load (Stress Test), it remains stable and functional.

## 8. Video Presentation

Youtube URL: https://youtu.be/l_GvbFgcj28

## Appendix A: Key Terminology
To ensure clarity, here are the definitions of the metrics used in this report:
* **Virtual Users (VUs):** Simulated concurrent users executing the test script in parallel loops.
* **P(95) Response Time:** The threshold where 95% of requests are faster than this value. This is a more accurate measure of user experience than the average.
* **Throughput:** The number of requests processed per second (RPS).
