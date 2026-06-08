When you're troubleshooting a network problem for an application hosted on IIS, capturing packets from **only one side** of the conversation often tells half the story. To see the full picture, you capture from the client and the server **at the same time** with Wireshark. Here's how to do it cleanly.

## Why capture both sides?

In network troubleshooting it's frequently necessary to capture packets from both the client and the server to fully understand what's happening during communication. A simultaneous capture lets you compare what each side sent and received — making it far easier to spot drops, retransmissions, resets, and latency.

## About Wireshark

Wireshark is a free, open-source network capture and analysis tool used worldwide. It isn't installed by default on any operating system, so you'll need to download and install it. To follow along you need:

1. The tool from the official site — [Wireshark · Download](https://www.wireshark.org/download.html)
2. **Administrator access** on **both** the client and the server

## Capturing the trace

Perform these steps on **both** machines so the captures overlap in time:

1. **Run Wireshark as administrator.** On Windows, open the Start menu, type *Wireshark*, then right-click it and choose **Run as administrator**.
2. **Select the interface.** Wireshark can capture from all adapters, but you can isolate one using the **Capture** menu. A live traffic indicator next to each interface name helps you pick the active one.
3. **Start the capture.** From the toolbar choose **Capture → Start**, or click the blue shark-fin button.
4. **Reproduce the problem.** With capture running on both sides, perform the action you want to investigate. You'll see packet details scrolling into view.
5. **Stop the capture.** From the toolbar choose **Capture → Stop**, or click the red square button.

> Coordinate the start and stop on both machines so the two captures cover the same window of time — that overlap is what makes a simultaneous trace valuable.

## Saving the trace

1. Choose **File → Save As**.
2. Save as `*.pcapng` — the default Wireshark format.
3. If you need to open the trace in **Netmon**, change the *Save as type* dropdown to **Microsoft Netmon 2.x** and save as `*.cap`.

With matched client-side and server-side traces in hand, you have everything needed for a comprehensive, side-by-side review of the network flow.

---

*Originally published on the [Microsoft IIS Support Blog](https://techcommunity.microsoft.com/blog/iis-support-blog/capture-a-network-trace--wireshark/4245529).*
