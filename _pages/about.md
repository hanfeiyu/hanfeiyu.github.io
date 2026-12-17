---
layout: about
title: Home
permalink: /
subtitle: "<span style='color:#002676; font-weight:600;'>Email: hanfeiyu [at] berkeley [dot] edu</span>"

profile:
  align: right
  image: self-photo-hiking.JPG
  image_circular: false # crops the image to make it circular
  # more_info: >
  #   <p>Email: hyu42 at stevens dot edu</p>

selected_papers: true # includes a list of papers marked as "selected={true}"
social: false # includes social icons at the bottom of the page

announcements:
  enabled: true # includes a list of news items
  scrollable: true # adds a vertical scroll bar if there are more than 3 news items
  limit: # leave blank to include all the news in the `_news` folder

latest_posts:
  enabled: false
  scrollable: true # adds a vertical scroll bar if there are more than 3 new posts items
  limit: 3 # leave blank to include all the blog posts
---

Greetings! I am a Postdoctoral Scholar at the [Sky Computing Lab](https://sky.cs.berkeley.edu/) in the Department of Electrical Engineering and Computer Sciences at the [University of California, Berkeley](https://www.berkeley.edu/), where I work with Prof. [Ion Stoica](https://people.eecs.berkeley.edu/~istoica/).

I received my Ph.D. in Computer Engineering from [Stevens Institute of Technology](https://www.stevens.edu/), where I was advised by Prof. [Hao Wang](https://intellisys.haow.us/haowang/).
Prior to that, I received my M.S. in Computer Science and Systems from the [University of Washington Tacoma](https://www.tacoma.uw.edu/), advised by Prof. [Wes J. Lloyd](http://faculty.washington.edu/wlloyd/index.html) and Dr. [Athirai A. Irissappane](https://sites.google.com/view/athirai/).
I received my Bachelor of Science in Engineering in Electronic Science and Technology from [Shanghai Jiao Tong University](http://en.sjtu.edu.cn/).

I was a Research Intern at [Microsoft Azure Research](https://www.microsoft.com/en-us/research/group/azure-research-systems/), [Microsoft 365 Research](https://www.microsoft.com/en-us/research/group/m365-research/), and [ByteDance Seed](https://seed.bytedance.com/en/).

I am the recipient of various academic awards, including [**SoCC ’24 Best Paper Award**](https://hanfeiyu.github.io/assets/pdf/socc24-best-paper.pdf) and [**SC ’24 Best Student Paper Finalist**](https://sc24.conference-program.com/presentation/?id=pap594&sess=sess392). I was selected as one of the [**2025 MLCommons ML and Systems Rising Stars**](https://mlcommons.org/2025/06/2025-mlc-rising-stars/).

My research interests lie in **AI Systems**, **LLM Serving**, **RL, Agent, and RSI Infrastructure**, and **Serverless Computing**.

- **RL and post-training infrastructure**: [SoCC ’26](https://intellisys.haow.us/assets/pdf/ruiwei-socc26.pdf), [SoCC ’25](https://doi.org/10.1145/3772052.3772227), [VLDB ’25](https://dl.acm.org/doi/abs/10.14778/3696435.3696441), [SC ’24 (_Best Student Paper Finalist_)](https://dl.acm.org/doi/10.1109/SC41406.2024.00045), [AAAI ’24](https://ojs.aaai.org/index.php/AAAI/article/view/29592)
- **Serverless inference for Deep Learning, LoRA, and MoE models**: [NSDI ’27](https://arxiv.org/abs/2505.14468), [SoCC ’24 (_Best Paper Award_)](https://dl.acm.org/doi/10.1145/3698038.3698509), [TPDS ’25](https://ieeexplore.ieee.org/document/11271332)
- **Efficient MoE and Multimodal LLM serving systems**: [EuroSys ’26](https://dl.acm.org/doi/10.1145/3767295.3769319)
- **Container management for FaaS and CaaS platforms**: [ATC ’26](https://dl.acm.org/doi/10.1145/3828523.3857110), [ASPLOS ’24](https://doi.org/10.1145/3617232.3624871), [TPDS ’24](https://ieeexplore.ieee.org/document/10682062), [HPDC ’23](https://dl.acm.org/doi/10.1145/3588195.3592996), [WWW ’22](https://doi.org/10.1145/3485447.3511979), [ACSOS ’21](https://ieeexplore.ieee.org/document/9659513)

I have led or co-led the following public projects:

{% capture reef_stars %}{% include github-stars.liquid repository='Human-Agent-Society/reef' name='REEF' %}{% endcapture %}
{% capture azure_dataset_stars %}{% include github-stars.liquid repository='Azure/AzurePublicDataset' name='Azure Public Dataset' %}{% endcapture %}

- <span class="project-inline"><a href="https://github.com/Human-Agent-Society/reef"><strong>REEF</strong></a> <a href="https://github.com/Human-Agent-Society/reef/stargazers" aria-label="View REEF GitHub stars">{{ reef_stars | strip_newlines }}</a></span> — infrastructure for continually self-improving agents.
- <span class="project-inline"><a href="https://github.com/Azure/AzurePublicDataset/blob/master/AzurePodDataset2026.md"><strong>Azure Production Traces</strong></a> <a href="https://github.com/Azure/AzurePublicDataset/stargazers" aria-label="View Azure Public Dataset GitHub stars">{{ azure_dataset_stars | strip_newlines }}</a></span> — pod traces from Azure Kubernetes Service (AKS), released with our [Unipool](https://dl.acm.org/doi/10.1145/3828523.3857110) paper.
