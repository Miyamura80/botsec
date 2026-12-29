import android from "./assets/logos/android.svg";
import apple from "./assets/logos/apple.svg";
import arm from "./assets/logos/arm.svg";
import aws from "./assets/logos/aws.svg";
import chatgpt from "./assets/logos/chatgpt.svg";
import claude from "./assets/logos/claude.svg";
import gemini from "./assets/logos/gemini.svg";
import googleCloud from "./assets/logos/google-cloud.svg";
import linux from "./assets/logos/linux.svg";
import nvidia from "./assets/logos/nvidia.svg";
import qualcomm from "./assets/logos/qualcomm.svg";
import ros from "./assets/logos/ros.svg";
import ubuntu from "./assets/logos/ubuntu.svg";

/** Brand marks in their own colours, from svgl and Simple Icons. Examples only. */
export const LOGOS = {
    claude: { name: "Claude", src: claude },
    gemini: { name: "Gemini", src: gemini },
    chatgpt: { name: "ChatGPT", src: chatgpt },
    aws: { name: "AWS", src: aws },
    googleCloud: { name: "Google Cloud", src: googleCloud },
    android: { name: "Android", src: android },
    apple: { name: "Apple", src: apple },
    ros: { name: "ROS", src: ros },
    linux: { name: "Linux", src: linux },
    ubuntu: { name: "Ubuntu", src: ubuntu },
    nvidia: { name: "NVIDIA", src: nvidia },
    arm: { name: "Arm", src: arm },
    qualcomm: { name: "Qualcomm", src: qualcomm },
};

export type LogoName = keyof typeof LOGOS;
