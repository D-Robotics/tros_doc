---
sidebar_position: 2
---

# 5.1.2 apt 安装与升级

```mdx-code-block
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import DocScope from '@site/src/components/DocScope';
```

本章节介绍 RDK 平台如何使用 apt 安装 TogetheROS.Bot。

## RDK 平台

前提

- 已完成[环境准备](./preparation.md)章节工作
- RDK 已安装 Ubuntu 系统
- RDK 能够正常访问互联网
- RDK 能够远程 ssh

<DocScope products="RDK-X3">

:::info 📋 系统版本确认与下载

安装 TogetheROS 前需要确认系统版本和下载最新镜像，系统镜像下载请参考：[下载资源汇总](https://developer.d-robotics.cc/rdk_x_doc/Quick_start/download?v=3.0.0&p=RDK+X3)

:::

</DocScope>

<DocScope products="RDK-X5">

:::info 📋 系统版本确认与下载

安装 TogetheROS 前需要确认系统版本和下载最新镜像，系统镜像下载请参考：[下载资源汇总](https://developer.d-robotics.cc/rdk_x_doc/Quick_start/download?v=3.5.0&p=RDK+X5)

:::

</DocScope>

<DocScope products="RDK-S100">

:::info 📋 系统版本确认与下载

安装 TogetheROS 前需要确认系统版本和下载最新镜像，系统镜像下载请参考：[下载资源汇总](https://developer.d-robotics.cc/rdk_s_doc/Quick_start/download?v=4.0.5&p=RDK+S100)

:::

</DocScope>

<DocScope products="RDK-S600">

:::info 📋 系统版本确认与下载

安装 TogetheROS 前需要确认系统版本和下载最新镜像，系统镜像下载请参考：[下载资源汇总](https://developer.d-robotics.cc/rdk_s_doc/Quick_start/download?v=5.1.0&p=RDK+S600)

:::

</DocScope>

<DocScope products="RDK X3">


RDK X3 平台请注意：

:::caution 注意
- **2.x 版本 tros.b 仅支持 2.x 版本系统镜像，1.x 版本 tros.b 仅支持 1.x 版本系统。**
- **如果您使用的是 1.x 版本系统镜像，需要参考[环境准备](./preparation.md)章节将系统升级到 2.x 版本。**
- **系统和 tros.b 版本号查看方法以及详细说明，请查看[常见问题](https://developer.d-robotics.cc/rdk_x_doc/FAQ/applications_and_examples)。**
:::


</DocScope>

<DocScope products="RDK X3,RDK X5">

| 依赖关系    | 1.x tros.b  | 2.x tros.b |
| -----------| ------------| ------------|
| 1.x 系统镜像 |       √     |       x     |
| 2.x 系统镜像 |       x     |       √     |

</DocScope>

### 安装 tros.b

**注意：这里使用的 RDK IP 为 10.64.61.241，安装时需要根据自己的 RDK IP 进行替换**

登录 RDK：

```shell
ssh root@10.64.61.241
```

安装 tros.b 功能包：

<DocScope products="RDK-X3">
<Tabs groupId="tros-distro">
<TabItem value="foxy" label="Foxy">

```bash
sudo apt update
sudo apt install tros
```

</TabItem>

<TabItem value="humble" label="Humble">

```bash
sudo apt update
sudo apt install tros-humble
```

</TabItem>
</Tabs>
</DocScope>

<DocScope products="RDK-X5">
<Tabs groupId="tros-distro">
<TabItem value="humble" label="Humble">

```bash
sudo apt update
sudo apt install tros-humble
```

</TabItem>

<TabItem value="jazzy" label="Jazzy">

```bash
sudo apt update
sudo apt install tros-jazzy
```

</TabItem>
</Tabs>
</DocScope>

<DocScope products="RDK-S100">
<Tabs groupId="tros-distro">
<TabItem value="humble" label="Humble">

```bash
sudo apt update
sudo apt install tros-humble
```

</TabItem>
</Tabs>
</DocScope>

<DocScope products="RDK-S600">
<Tabs groupId="tros-distro">
<TabItem value="jazzy" label="Jazzy">

```bash
sudo apt update
sudo apt install tros-jazzy
```

</TabItem>
</Tabs>
</DocScope>

<DocScope products="RDK-X3">

:::caution **注意**
- **如果 `sudo apt update` 命令执行失败或报错，请查看[常见问题](https://developer.d-robotics.cc/rdk_x_doc/FAQ/hardware_and_system?v=3.0.0&p=RDK+X3#q10-apt-update-%E5%91%BD%E4%BB%A4%E6%89%A7%E8%A1%8C%E5%A4%B1%E8%B4%A5%E6%88%96%E6%8A%A5%E9%94%99%E5%A6%82%E4%BD%95%E5%A4%84%E7%90%86)章节的 `Q10: apt update 命令执行失败或报错如何处理？` 解决。**
- **如果您运行安装命令后提示 `E: Unmet dependencies. Try 'apt --fix-broken install' with no packages (or specify a solution).` ，先执行 `apt --fix-broken install` 命令安装相关依赖后再安装 tros.b。**
:::

</DocScope>

<DocScope products="RDK-X5">

:::caution **注意**
- **如果 `sudo apt update` 命令执行失败或报错，请查看[常见问题](https://developer.d-robotics.cc/rdk_x_doc/FAQ/hardware_and_system?v=3.5.0&p=RDK+X5#q10-apt-update-%E5%91%BD%E4%BB%A4%E6%89%A7%E8%A1%8C%E5%A4%B1%E8%B4%A5%E6%88%96%E6%8A%A5%E9%94%99%E5%A6%82%E4%BD%95%E5%A4%84%E7%90%86)章节的 `Q10: apt update 命令执行失败或报错如何处理？` 解决。**
- **如果您运行安装命令后提示 `E: Unmet dependencies. Try 'apt --fix-broken install' with no packages (or specify a solution).` ，先执行 `apt --fix-broken install` 命令安装相关依赖后再安装 tros.b。**
:::

</DocScope>

<DocScope products="RDK-S100">

:::caution **注意**
- **如果 `sudo apt update` 命令执行失败或报错，请查看[常见问题](https://developer.d-robotics.cc/rdk_s_doc/FAQ/hardware_and_system#q6-apt-update-%E5%91%BD%E4%BB%A4%E6%89%A7%E8%A1%8C%E5%A4%B1%E8%B4%A5%E6%88%96%E6%8A%A5%E9%94%99%E5%A6%82%E4%BD%95%E5%A4%84%E7%90%86)章节的 `Q6: apt update 命令执行失败或报错如何处理？` 解决。**
- **如果您运行安装命令后提示 `E: Unmet dependencies. Try 'apt --fix-broken install' with no packages (or specify a solution).` ，先执行 `apt --fix-broken install` 命令安装相关依赖后再安装 tros.b。**
:::

</DocScope>

<DocScope products="RDK-S600">

:::caution **注意**
- **如果 `sudo apt update` 命令执行失败或报错，请查看[常见问题](https://developer.d-robotics.cc/rdk_s_doc/FAQ/hardware_and_system?v=5.1.0&p=RDK+S600#q6-apt-update-%E5%91%BD%E4%BB%A4%E6%89%A7%E8%A1%8C%E5%A4%B1%E8%B4%A5%E6%88%96%E6%8A%A5%E9%94%99%E5%A6%82%E4%BD%95%E5%A4%84%E7%90%86)章节的 `Q6: apt update 命令执行失败或报错如何处理？` 解决。**
- **如果您运行安装命令后提示 `E: Unmet dependencies. Try 'apt --fix-broken install' with no packages (or specify a solution).` ，先执行 `apt --fix-broken install` 命令安装相关依赖后再安装 tros.b。**
:::

</DocScope>



安装完成后，查看/opt 目录下文件

```bash
root@ubuntu:/userdata# ls /opt/
hobot  tros
```

可以看到 tros.b 已安装在/opt 目录下

### 升级 tros.b

以下以 RDK 为例介绍升级方法。

登录 RDK

```shell
ssh root@10.64.61.241
```

升级 tros.b deb 包

```shell
sudo apt update
sudo apt upgrade
```

<DocScope products="RDK-X3">

:::caution **注意**
**如果 `sudo apt update` 命令执行失败或报错，请查看[常见问题](https://developer.d-robotics.cc/rdk_x_doc/FAQ/hardware_and_system?v=3.0.0&p=RDK+X3#q10-apt-update-%E5%91%BD%E4%BB%A4%E6%89%A7%E8%A1%8C%E5%A4%B1%E8%B4%A5%E6%88%96%E6%8A%A5%E9%94%99%E5%A6%82%E4%BD%95%E5%A4%84%E7%90%86)章节的 `Q10: apt update 命令执行失败或报错如何处理？` 解决。**
:::

</DocScope>

<DocScope products="RDK-X5">

:::caution **注意**
**如果 `sudo apt update` 命令执行失败或报错，请查看[常见问题](https://developer.d-robotics.cc/rdk_x_doc/FAQ/hardware_and_system?v=3.5.0&p=RDK+X5#q10-apt-update-%E5%91%BD%E4%BB%A4%E6%89%A7%E8%A1%8C%E5%A4%B1%E8%B4%A5%E6%88%96%E6%8A%A5%E9%94%99%E5%A6%82%E4%BD%95%E5%A4%84%E7%90%86)章节的 `Q10: apt update 命令执行失败或报错如何处理？` 解决。**
:::

</DocScope>

<DocScope products="RDK-S100">

:::caution **注意**
**如果 `sudo apt update` 命令执行失败或报错，请查看[常见问题](https://developer.d-robotics.cc/rdk_s_doc/FAQ/hardware_and_system#q6-apt-update-%E5%91%BD%E4%BB%A4%E6%89%A7%E8%A1%8C%E5%A4%B1%E8%B4%A5%E6%88%96%E6%8A%A5%E9%94%99%E5%A6%82%E4%BD%95%E5%A4%84%E7%90%86)章节的 `Q6: apt update 命令执行失败或报错如何处理？` 解决。**
:::

</DocScope>

<DocScope products="RDK-S600">

:::caution **注意**
**如果 `sudo apt update` 命令执行失败或报错，请查看[常见问题](https://developer.d-robotics.cc/rdk_s_doc/FAQ/hardware_and_system?v=5.1.0&p=RDK+S600#q6-apt-update-%E5%91%BD%E4%BB%A4%E6%89%A7%E8%A1%8C%E5%A4%B1%E8%B4%A5%E6%88%96%E6%8A%A5%E9%94%99%E5%A6%82%E4%BD%95%E5%A4%84%E7%90%86)章节的 `Q6: apt update 命令执行失败或报错如何处理？` 解决。**
:::

</DocScope>

### 查看当前 tros.b 版本

<DocScope products="RDK-X3">
<Tabs groupId="tros-distro">
<TabItem value="foxy" label="Foxy">

```bash
root@ubuntu:~# apt show tros
Package: tros
Version: 2.0.0-20230523223852
Maintainer: kairui.wang <kairui.wang@d-robotics.cc>
Installed-Size: unknown
Depends: hobot-models-basic, tros-ros-base, tros-ai-msgs, tros-audio-control, tros-audio-msg, tros-audio-tracking, tros-body-tracking, tros-dnn-benchmark-example, tros-dnn-node, tros-dnn-node-example, tros-dnn-node-sample, tros-elevation-net, tros-gesture-control, tros-hand-gesture-detection, tros-hand-lmk-detection, tros-hbm-img-msgs, tros-hobot-app-xrrobot-body-tracking, tros-hobot-app-xrrobot-gesture-control, tros-hobot-codec, tros-hobot-cv, tros-hobot-falldown-detection, tros-hobot-hdmi, tros-hobot-image-publisher, tros-hobot-mot, tros-hobot-usb-cam, tros-image-subscribe-example, tros-img-msgs, tros-imu-sensor, tros-line-follower-model, tros-line-follower-perception, tros-mipi-cam, tros-mono2d-body-detection, tros-mono2d-trash-detection, tros-mono3d-indoor-detection, tros-parking-perception, tros-parking-search, tros-rgbd-sensor, tros-websocket, tros-xrrobot, tros-xrrobot-msgs
Download-Size: 980 B
APT-Manual-Installed: yes
APT-Sources: http://archive.d-robotics.cc/ubuntu-rdk focal/main arm64 Packages
Description: TogetheROS Bot

```

可以看到当前 tros.b 版本已升级为 2.0.0 版本

</TabItem>

<TabItem value="humble" label="Humble">

```bash
root@ubuntu:~# apt show tros-humble
Package: tros-humble
Version: 2.2.0-jammy.20240410.221258
Priority: optional
Section: misc
Maintainer: zhuo <zhuo.wang@d-robotics.cc>
Installed-Size: 44.0 kB
Depends: hobot-models-basic, tros-humble-ai-msgs, tros-humble-audio-control, tros-humble-audio-msg, tros-humble-audio-tracking, tros-humble-base, tros-humble-body-tracking, tros-humble-dnn-benchmark-example, tros-humble-dnn-node, tros-humble-dnn-node-example, tros-humble-dnn-node-sample, tros-humble-elevation-net, tros-humble-gesture-control, tros-humble-hand-gesture-detection, tros-humble-hand-lmk-detection, tros-humble-hbm-img-msgs, tros-humble-hobot-audio, tros-humble-hobot-chatbot, tros-humble-hobot-codec, tros-humble-hobot-cv, tros-humble-hobot-falldown-detection, tros-humble-hobot-hdmi, tros-humble-hobot-image-publisher, tros-humble-hobot-llm, tros-humble-hobot-mot, tros-humble-hobot-shm, tros-humble-hobot-tts, tros-humble-hobot-usb-cam, tros-humble-hobot-vio, tros-humble-hobot-visualization, tros-humble-img-msgs, tros-humble-imu-sensor, tros-humble-line-follower-model, tros-humble-line-follower-perception, tros-humble-mipi-cam, tros-humble-mono2d-body-detection, tros-humble-mono2d-trash-detection, tros-humble-mono3d-indoor-detection, tros-humble-parking-perception, tros-humble-parking-search, tros-humble-rgbd-sensor, tros-humble-websocket, tros-humble-ros-workspace
Download-Size: 5,546 B
APT-Manual-Installed: yes
APT-Sources: http://archive.d-robotics.cc/ubuntu-rdk jammy/main arm64 Packages
Description: TogetheROS Bot

```

可以看到当前 tros.b 版本已升级为 2.2.0 版本。

</TabItem>
</Tabs>
</DocScope>

<DocScope products="RDK-X5">
<Tabs groupId="tros-distro">
<TabItem value="humble" label="Humble">

```bash
root@ubuntu:~# apt show tros-humble
Package: tros-humble
Version: 2.2.0-jammy.20240410.221258
Priority: optional
Section: misc
Maintainer: zhuo <zhuo.wang@d-robotics.cc>
Installed-Size: 44.0 kB
Depends: hobot-models-basic, tros-humble-ai-msgs, tros-humble-audio-control, tros-humble-audio-msg, tros-humble-audio-tracking, tros-humble-base, tros-humble-body-tracking, tros-humble-dnn-benchmark-example, tros-humble-dnn-node, tros-humble-dnn-node-example, tros-humble-dnn-node-sample, tros-humble-elevation-net, tros-humble-gesture-control, tros-humble-hand-gesture-detection, tros-humble-hand-lmk-detection, tros-humble-hbm-img-msgs, tros-humble-hobot-audio, tros-humble-hobot-chatbot, tros-humble-hobot-codec, tros-humble-hobot-cv, tros-humble-hobot-falldown-detection, tros-humble-hobot-hdmi, tros-humble-hobot-image-publisher, tros-humble-hobot-llm, tros-humble-hobot-mot, tros-humble-hobot-shm, tros-humble-hobot-tts, tros-humble-hobot-usb-cam, tros-humble-hobot-vio, tros-humble-hobot-visualization, tros-humble-img-msgs, tros-humble-imu-sensor, tros-humble-line-follower-model, tros-humble-line-follower-perception, tros-humble-mipi-cam, tros-humble-mono2d-body-detection, tros-humble-mono2d-trash-detection, tros-humble-mono3d-indoor-detection, tros-humble-parking-perception, tros-humble-parking-search, tros-humble-rgbd-sensor, tros-humble-websocket, tros-humble-ros-workspace
Download-Size: 5,546 B
APT-Manual-Installed: yes
APT-Sources: http://archive.d-robotics.cc/ubuntu-rdk jammy/main arm64 Packages
Description: TogetheROS Bot

```

可以看到当前 tros.b 版本已升级为 2.2.0 版本。

</TabItem>

<TabItem value="jazzy" label="Jazzy">

```bash
root@ubuntu:~# apt show tros-jazzy
Package: tros-jazzy
Version: 2.5.8-noble.20261128.003312
Priority: optional
Section: misc
Maintainer: zhuo <zhuo.wang@d-robotics.cc>
Installed-Size: 52.2 kB
Depends: hobot-models-basic, tros-jazzy-ai-msgs, tros-jazzy-audio-control, tros-jazzy-audio-msg, tros-jazzy-audio-tracking, tros-jazzy-base, tros-jazzy-clip-encode-image, tros-jazzy-clip-encode-text, tros-jazzy-clip-manage, tros-jazzy-clip-msgs, tros-jazzy-dnn-benchmark-example, tros-jazzy-dnn-node, tros-jazzy-dnn-node-example, tros-jazzy-dnn-node-sample, tros-jazzy-dstereo-occnet, tros-jazzy-elevation-net, tros-jazzy-face-age-detection, tros-jazzy-face-landmarks-detection, tros-jazzy-hand-gesture-detection, tros-jazzy-hand-landmarks-mediapipe, tros-jazzy-hand-lmk-detection, tros-jazzy-hbm-img-msgs, tros-jazzy-hobot-codec, tros-jazzy-hobot-cv, tros-jazzy-hobot-dosod, tros-jazzy-hobot-falldown-detection, tros-jazzy-hobot-image-publisher, tros-jazzy-hobot-mot, tros-jazzy-hobot-rtsp-client, tros-jazzy-hobot-shm, tros-jazzy-hobot-stereonet, tros-jazzy-hobot-stereonet-utils, tros-jazzy-hobot-usb-cam, tros-jazzy-hobot-visualization, tros-jazzy-hobot-yolo-world, tros-jazzy-hobot-zed-cam, tros-jazzy-img-msgs, tros-jazzy-imu-sensor, tros-jazzy-mipi-cam, tros-jazzy-mono-edgesam, tros-jazzy-mono-mobilesam, tros-jazzy-mono-ocr-detection, tros-jazzy-mono-ocr-recognition, tros-jazzy-mono-pwcnet, tros-jazzy-mono2d-body-detection, tros-jazzy-mono2d-trash-detection, tros-jazzy-mono3d-indoor-detection, tros-jazzy-palm-detection-mediapipe, tros-jazzy-pointcloud-web-viewer, tros-jazzy-reid, tros-jazzy-tros-lowpass-filter, tros-jazzy-tros-perception-fusion, tros-jazzy-websocket, tros-jazzy-ros-workspace
Download-Size: 6,398 B
APT-Manual-Installed: yes
APT-Sources: http://archive.d-robotics.cc/ubuntu-rdk-x5-beta noble/main arm64 Packages
Description: TogetheROS Bot

```

可以看到当前 tros.b 版本已升级为 2.5.8 版本。

</TabItem>
</Tabs>
</DocScope>

<DocScope products="RDK-S100">
<Tabs groupId="tros-distro">
<TabItem value="humble" label="Humble">

```bash
root@ubuntu:~# apt show tros-humble
Package: tros-humble
Version: 2.2.0-jammy.20240410.221258
Priority: optional
Section: misc
Maintainer: zhuo <zhuo.wang@d-robotics.cc>
Installed-Size: 44.0 kB
Depends: hobot-models-basic, tros-humble-ai-msgs, tros-humble-audio-control, tros-humble-audio-msg, tros-humble-audio-tracking, tros-humble-base, tros-humble-body-tracking, tros-humble-dnn-benchmark-example, tros-humble-dnn-node, tros-humble-dnn-node-example, tros-humble-dnn-node-sample, tros-humble-elevation-net, tros-humble-gesture-control, tros-humble-hand-gesture-detection, tros-humble-hand-lmk-detection, tros-humble-hbm-img-msgs, tros-humble-hobot-audio, tros-humble-hobot-chatbot, tros-humble-hobot-codec, tros-humble-hobot-cv, tros-humble-hobot-falldown-detection, tros-humble-hobot-hdmi, tros-humble-hobot-image-publisher, tros-humble-hobot-llm, tros-humble-hobot-mot, tros-humble-hobot-shm, tros-humble-hobot-tts, tros-humble-hobot-usb-cam, tros-humble-hobot-vio, tros-humble-hobot-visualization, tros-humble-img-msgs, tros-humble-imu-sensor, tros-humble-line-follower-model, tros-humble-line-follower-perception, tros-humble-mipi-cam, tros-humble-mono2d-body-detection, tros-humble-mono2d-trash-detection, tros-humble-mono3d-indoor-detection, tros-humble-parking-perception, tros-humble-parking-search, tros-humble-rgbd-sensor, tros-humble-websocket, tros-humble-ros-workspace
Download-Size: 5,546 B
APT-Manual-Installed: yes
APT-Sources: http://archive.d-robotics.cc/ubuntu-rdk jammy/main arm64 Packages
Description: TogetheROS Bot

```

可以看到当前 tros.b 版本已升级为 2.2.0 版本。

</TabItem>
</Tabs>
</DocScope>

<DocScope products="RDK-S600">
<Tabs groupId="tros-distro">
<TabItem value="jazzy" label="Jazzy">

```bash
root@ubuntu:~# apt show tros-jazzy
Package: tros-jazzy
Version: 2.5.0-noble.20251202.080038
Priority: optional
Section: misc
Maintainer: zhuo <zhuo.wang@d-robotics.cc>
Installed-Size: 44.0 kB
Depends: hobot-models-basic, tros-jazzy-ai-msgs, tros-jazzy-audio-control, tros-jazzy-audio-msg, tros-jazzy-audio-tracking, tros-jazzy-base, tros-jazzy-body-tracking, tros-jazzy-dnn-benchmark-example, tros-jazzy-dnn-node, tros-jazzy-dnn-node-example, tros-jazzy-dnn-node-sample, tros-jazzy-elevation-net, tros-jazzy-gesture-control, tros-jazzy-hand-gesture-detection, tros-jazzy-hand-lmk-detection, tros-jazzy-hbm-img-msgs, tros-humble-hobot-audio, tros-jazzy-hobot-chatbot, tros-jazzy-hobot-codec, tros-jazzy-hobot-cv, tros-jazzy-hobot-falldown-detection, tros-jazzy-hobot-hdmi, tros-jazzy-hobot-image-publisher, tros-jazzy-hobot-llm, tros-jazzy-hobot-mot, tros-jazzy-hobot-shm, tros-jazzy-hobot-tts, tros-jazzy-hobot-usb-cam, tros-jazzy-hobot-vio, tros-humble-hobot-visualization, tros-jazzy-img-msgs, tros-jazzy-imu-sensor, tros-jazzy-line-follower-model, tros-humble-line-follower-perception, tros-jazzy-mipi-cam, tros-jazzy-mono2d-body-detection, tros-jazzy-mono2d-trash-detection, tros-jazzy-mono3d-indoor-detection, tros-jazzy-parking-perception, tros-jazzy-parking-search, tros-jazzy-rgbd-sensor, tros-jazzy-websocket, tros-jazzy-ros-workspace
Download-Size: 5,546 B
APT-Manual-Installed: yes
APT-Sources: http://archive.d-robotics.cc/ubuntu-rdk-s600 noble/main arm64 Packages
Description: TogetheROS Bot

```

可以看到当前 tros.b 版本已升级为 2.5.0 版本。

</TabItem>
</Tabs>
</DocScope>

:::caution 注意
- 查询显示的版本号 `Version` 是实际安装的 `tros.b` 的版本，可能和本示例中显示的版本号 `Version` 不一致。
- `tros.b` 的发布版本信息详见[版本发布记录](./changelog)。
:::
