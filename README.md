# 科室播报

让重复说过很多遍的话，一点就能清楚地说给患者听。

检查室、采血窗口和诊室里，医护人员常需要反复解释同样的动作与流程。这个小网页把常用短句按场景排好：点一句，设备就播报，同时用大字展示。希望减少重复口述的负担，把精力留给真正需要倾听和解释的时刻。

**直接使用：** [打开科室播报](https://kaiyue-zhang.github.io/keshi-bobao/)。也可以下载仓库 ZIP，解压后用支持中文语音的浏览器打开 `index.html`（`app.js` 需放在同一目录）。无需注册、安装或上传患者信息。手机和电脑均可使用。

## 怎样用

1. 选一个场景，点选需要播报的短句。
2. 根据需要调整语速、切换大字模式，或点“再说一遍”。
3. 点“管理”修改短句、排序、删除；改动只保存在当前设备的浏览器里。

**使用前请先核对短句。** 预设文字是演示，不是医疗规范或完整安全清单。检查禁忌、准备要求、时间、用药及护理交代应由所在科室按本机构流程核对。播报不能代替患者确认、知情沟通和个体化医嘱。

## 隐私与边界

本工具不要求姓名、病历、联系方式；不设账号和服务端，也不上传短句。自定义内容和设置存在当前浏览器，清理浏览器数据后可能丢失。不要在自定义短句中填写患者个人信息。页面不加载第三方字体或脚本。浏览器语音的音色、中文支持与离线能力因设备而异。

## 参与改进

欢迎医护人员反馈：哪个场景经常重复解释、目前怎么说、一天大约重复多少次、怎样的工具才真的方便。请勿提交患者姓名、病历、照片或其他个人信息。反馈记录格式见 [需求记录](FEEDBACK.md)。

这是一个长期公益工具开发计划的第一个项目：**技术不应该只服务于懂技术的人。** 如果你在其他职业也遇到重复、琐碎但一直没人解决的小麻烦，欢迎提出具体场景。项目不宣称已有临床试用或减负效果。

## 开发与部署

无框架、无构建依赖；用浏览器直接打开 `index.html`，或在目录内运行 `python3 -m http.server 8000` 后访问 `http://localhost:8000`。将文件上传到任何支持静态网页的 HTTPS 服务即可部署。小红书小工具需要单独的兼容包和真机验证。

代码与文字以 [MIT License](LICENSE) 发布。欢迎基于真实反馈改进；医疗短句需要各机构自行审核。

---

# Department Phrase Broadcaster

A small, free tool for clinical staff who repeat the same instructions throughout the day. Pick a phrase by setting, tap once to speak it aloud, and show the words in large type. The aim is to leave more time for listening and individual conversations.

**Use:** Open [the live tool](https://kaiyue-zhang.github.io/keshi-bobao/), or download the repository ZIP, extract it, and open `index.html` with `app.js` beside it in a browser with Chinese speech support. No account, installation, or patient information is required.

Choose a setting, tap a phrase, adjust speech speed or text size, and edit phrases locally. Custom phrases and preferences stay in this browser; clearing browser data may erase them. Do not enter patient identifiers. Speech quality and offline support depend on the device.

**Clinical boundary:** The included phrases are examples, not validated clinical instructions or a complete safety checklist. Staff must review them against local procedures before use. This tool does not replace individual advice, consent, or confirming that a patient understood.

The broader volunteer project builds small tools for people who do not work in technology. Technology should serve them too. Feedback from real users is tracked separately in [FEEDBACK.md](FEEDBACK.md), without patient details. Licensed under [MIT](LICENSE).
