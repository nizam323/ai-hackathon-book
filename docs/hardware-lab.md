# Hardware & Lab Setup

## Components

1. **Digital Twin Workstation**
   - GPU: NVIDIA RTX 4070 Ti or higher
   - CPU: Intel i7 / AMD Ryzen 9
   - RAM: 64 GB
   - OS: Ubuntu 22.04 LTS

2. **Physical AI Edge Kit**
   - Brain: NVIDIA Jetson Orin Nano / NX
   - Eyes: Intel RealSense D435i / D455
   - Balance: IMU (BNO055)
   - Voice: USB Microphone/Speaker

3. **Robot Lab Options**
   - **Proxy Approach**: Quadruped robot (Unitree Go2 Edu)
   - **Miniature Humanoid**: Table-top robots (Hiwonder, OP3)
   - **Premium Lab**: Full humanoid (Unitree G1)

## Architecture Summary

| Component  | Hardware                | Function                          |
|------------|------------------------|----------------------------------|
| Sim Rig    | PC with RTX 4080       | Runs Isaac Sim, Gazebo, Unity    |
| Edge Brain | Jetson Orin Nano       | Runs inference stack             |
| Sensors    | RealSense Camera + Lidar| Feeds real-world data            |
| Actuator   | Unitree Go2 or G1      | Receives motor commands          |
