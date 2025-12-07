Module 1 — Introduction to ROS2

ROS2 (Robot Operating System 2) aik modern robotics framework hai jo humanoid robots, drones, autonomous cars, aur industrial robots ko control karne ke liye use hota hai.

ROS2 ka main goal hai robots ko

communicate karwana

sensors read karwana

motors control karwana

AI models run karwana

🔹 Why ROS2? (ROS1 vs ROS2)
Feature	ROS1	ROS2
Speed	Slow	Much Faster
Real-time support	❌ No	✅ Yes
Security	Weak	Strong
Multi-robot	Limited	Excellent
DDS Middleware	❌ No	✅ Built-in
🔹 ROS2 Core Concepts
1. Nodes

Program ke small pieces jo robot ke different kaam karte hain.
Example:

Camera node

Motor controller node

AI detection node

2. Topics

Nodes ek dosre ko messages send/receive karte hain.

Example:

/camera/image (camera frames)

/cmd_vel (robot movement commands)

3. Services

Ek node request bhejta hai, doosra reply deta hai.

Example:
“battery percentage kya hai?”

4. Actions

Long time tasks ke liye.

Example:
“Is point tak walk karo.”

🔹 ROS2 Humanoid Usage

Hum humanoid robot me ROS2 ko use karte hain:

✔ Walking control
✔ Balance system
✔ Vision processing
✔ Speech + LLM instructions
✔ Sensor fusion
✔ Movement planning

🔹 Install ROS2 (Ubuntu Linux)

ROS2 Linux par best chalta hai. Install steps:

sudo apt update
sudo apt install ros-humble-desktop

🔹 Test the installation
ros2 run demo_nodes_cpp talker
ros2 run demo_nodes_cpp listener


Agar “Hello world” messages aa rahe hain → ROS2 working!

🔹 Summary

Is module me aapne seekha:

ROS2 kya hota hai

Nodes, topics, services, actions

Real robots me ROS2 ka use

Installation + testing