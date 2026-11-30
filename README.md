# dsh-mc-skin

给 [DeepSeek Harness](https://github.com/deepseek-ai/dsh) 的 **Minecraft 皮肤**：把网页界面换成方块像素风——泥土/草方块配色、像素边框、MC 字体阴影。

## 安装

```bash
dsh plugin --profile web add github:deepseekV4-pro/dsh-mc-skin
```

或在 DSH 的「插件管理 → 安装插件 → 在线安装」里粘贴仓库地址。

## 内容

| 文件 | 说明 |
|---|---|
| `index.js` | Host 侧入口 |
| `client.js` | 客户端皮肤注入（方块配色、像素边框、字体阴影） |
| `cordis.patch.yml` | bundle patch |
| `icon.svg` | 插件图标 |
| `locale/` | 多语言文案 |

## License

MIT
