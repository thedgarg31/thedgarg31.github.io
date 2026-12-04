import type { CaseStudySection, ImageAsset, Metric } from "./types";

/**
 * EIU Vietnam research internship.
 * Source of truth: the internship research report "Robotic Grasping System using
 * Reinforcement Learning" (Daksh Garg, Uzair Sabir; supervisor Tran Van Luan) and the KASSOW repository.
 * All result numbers are simulation results from that report.
 */
export const research = {
  title: "Vision-Guided Robotic Manipulation with RGB-D Perception, ROS2 and Reinforcement Learning",
  shortTitle: "Robotics research at EIU, Vietnam",
  institution: "Eastern International University (EIU), Binh Duong, Vietnam",
  partner: "Amity School of Engineering and Technology, Noida",
  period: "4 May – 3 July 2026",
  supervisor: "Tran Van Luan",
  team: "Daksh Garg, Uzair Sabir",
  status: "Research manuscript in preparation — not yet published.",
  codeUrl: "https://github.com/thedgarg31/KASSOW",
  summary:
    "Can a 7-DOF collaborative robot find an object with a camera, work out where it is in 3D, and learn to reach it — without hand-programmed trajectories? We combined YOLO11s detection on an Intel RealSense D435, depth-based 3D localisation, ROS2 Humble and a Soft Actor-Critic policy trained in MuJoCo, as the foundation for autonomous grasping.",
  hero: {
    src: "/images/eiu/kassow-arm-lab.jpg",
    alt: "Kassow KR0810 seven-axis collaborative arm with a wrist-mounted RealSense camera in the EIU robotics lab",
    width: 720,
    height: 1280,
  } satisfies ImageAsset,
  metrics: [
    { value: "300k", label: "SAC training timesteps" },
    { value: "99 / 99", label: "randomised goals reached", note: "in MuJoCo simulation" },
    { value: "2.59 cm", label: "mean end-effector error", note: "simulation" },
    { value: "1.46 cm", label: "best recorded error", note: "simulation" },
  ] satisfies Metric[],
  hardware: [
    { name: "Kassow Robots KR0810", detail: "7-DOF collaborative arm, 850 mm reach, ±0.05 mm repeatability" },
    { name: "Intel RealSense D435", detail: "RGB-D camera, 640×480 at 30 fps, eye-in-hand mount" },
    { name: "OnRobot gripper", detail: "End-effector for grasp execution" },
    { name: "RPLIDAR C1", detail: "2D lidar available in the workcell" },
    { name: "ROS2 Humble on Ubuntu 22.04", detail: "Middleware connecting perception, policy and robot control" },
  ],
  sections: [
    {
      heading: "Research question",
      body: [
        "How can a seven-degree-of-freedom collaborative robot be integrated with computer vision, ROS2 and reinforcement learning to reach randomly positioned targets accurately, while providing a scalable foundation for vision-guided grasping?",
      ],
    },
    {
      heading: "Perception: from pixels to metres",
      body: [
        "YOLO11s detects the target (a bottle in our tests) in each colour frame. The bounding-box centre (u, v) is paired with the aligned depth frame and deprojected with the camera intrinsics: X = (u − cx)·Z / fx and Y = (v − cy)·Z / fy.",
        "A single depth pixel is noisy, so depth is the median of a 5×5 window around the centre, and X, Y, Z are averaged over the last 20 frames with a deque. This kept grasp targets stable instead of jittering frame to frame.",
      ],
    },
    {
      heading: "Calibration: camera frame to robot base",
      body: [
        "Detections are in the camera frame; the robot moves in its base frame. We captured checkerboard images at 30 robot poses and solved the camera-to-gripper transform with Tsai's hand–eye method, then chained it with forward kinematics: P_base = T_base←tcp · T_tcp←camera · P_camera.",
      ],
    },
    {
      heading: "Learning to reach: Soft Actor-Critic in MuJoCo",
      body: [
        "We compared DQN, PPO, TD3 and SAC and chose SAC for its off-policy sample efficiency and fit for continuous control. The MuJoCo environment uses a 26-dimensional observation (joint positions, end-effector position and orientation, target) and continuous joint actions.",
        "A dense reward penalises position error plus 0.3 × orientation error, with +10 on success. After 300,000 timesteps the policy reached all 99 randomised evaluation goals in simulation, with a mean error of 0.0259 m and a best of 0.0146 m.",
      ],
    },
    {
      heading: "System integration with ROS2",
      body: [
        "Camera, YOLO11s, localisation, RL-policy and robot-control nodes communicate over ROS2 topics (/camera/color/image_raw, /yolo/detections, /target/pose, /joint_commands) with a TF2 transform buffer between frames. ROS2 was chosen over Modbus TCP and PROFINET for its distributed messaging and sensor/AI ecosystem.",
      ],
    },
    {
      heading: "Handling occlusion",
      body: [
        "When the object disappears from view, the system remembers its last known position, searches that area, re-detects and resumes the task. A PPO agent was also prototyped to learn viewpoint changes that recover visibility.",
      ],
    },
    {
      heading: "Limitations and next steps",
      bullets: [
        "The accuracy results are from simulation; sim-to-real transfer on the physical arm is the main open problem.",
        "The current scope is goal reaching; closed-loop grasp execution with the gripper is the next milestone.",
        "Depth quality on reflective or transparent objects limits localisation accuracy.",
      ],
    },
    {
      heading: "What I learned",
      bullets: [
        "Real sensors are messy: most of the engineering went into filtering, calibration and frame conventions, not the model.",
        "Picking an RL algorithm is a systems decision — sample efficiency and action space mattered more than benchmark scores.",
        "Collaborating with an international lab: presenting progress to faculty and co-writing a shared research report.",
      ],
    },
  ] satisfies CaseStudySection[],
  gallery: [
    { src: "/images/eiu/kassow-arm-workcell.jpg", alt: "Kassow arm above a parts tray with bottle targets", width: 591, height: 787, caption: "The workcell: KR0810 with eye-in-hand RealSense above the target tray." },
    { src: "/images/eiu/kassow-arm-front.jpg", alt: "Front view of the Kassow arm in the lab", width: 720, height: 1280, caption: "Front view of the 7-DOF collaborative arm." },
    { src: "/images/eiu/kassow-arm-grasp-target.jpg", alt: "Gripper positioned over a tray of bottles", width: 508, height: 679, caption: "Approaching a target in the tray." },
    { src: "/images/eiu/daksh-eiu-lab.jpg", alt: "Daksh Garg in the EIU robotics lab", width: 1600, height: 900, caption: "In the EIU robotics lab, June 2026." },
    { src: "/images/eiu/yolo-detection-mask.jpg", alt: "YOLO detection of a bottle next to its segmentation mask", width: 1093, height: 456, caption: "YOLO11s detection with 3D coordinates overlaid, and the segmentation mask." },
    { src: "/images/eiu/realsense-depth-map.jpg", alt: "Colour frame of the tray beside its RealSense depth map", width: 1067, height: 435, caption: "Colour frame and aligned RealSense depth map." },
    { src: "/images/eiu/mujoco-kassow-sim-1.jpg", alt: "Kassow arm model in the MuJoCo simulator", width: 1289, height: 725, caption: "KR0810 model in MuJoCo, used to train the SAC policy." },
    { src: "/images/eiu/sac-training-results.jpg", alt: "Charts of episode reward rising and position error falling during SAC training", width: 877, height: 446, caption: "SAC training: reward vs timesteps and position error vs episodes." },
    { src: "/images/eiu/ros2-node-graph.jpg", alt: "Diagram of ROS2 nodes and topics", width: 752, height: 671, caption: "ROS2 node graph connecting perception, policy and robot control." },
    { src: "/images/eiu/occlusion-recovery-flow.jpg", alt: "Five-step occlusion recovery flow", width: 1312, height: 490, caption: "Occlusion recovery: detect, lose, search, re-detect, resume." },
    { src: "/images/eiu/grasping-system-architecture.jpg", alt: "Full robotic grasping system architecture diagram", width: 1431, height: 787, caption: "Proposed robotic grasping system architecture." },
  ] satisfies ImageAsset[],
} as const;
