# MarkEdit-theme-vscode

[VS Code](https://code.visualstudio.com/) Light and Dark for [MarkEdit](https://github.com/MarkEdit-app/MarkEdit).

- [CSS theme](dist/markedit-theme-vscode.css) for **MarkEdit v1.38.0+**, following the editor window's appearance and preserving font family, size, and spacing settings.
- [Legacy JavaScript theme](dist/markedit-theme-vscode.js), retained for compatibility with older builds and using [MarkEdit-theming](https://github.com/MarkEdit-app/MarkEdit-theming).

<img width="344" title="VS Code Light" src="https://github.com/user-attachments/assets/fddcb291-75d0-461c-8dbd-b9230bcc524e" /> <img width="344" title="VS Code Dark" src="https://github.com/user-attachments/assets/fd0d5de6-db2c-4399-ab88-750b87c5d673" />

For CSS customization, see MarkEdit's [Theming guide](https://github.com/MarkEdit-app/MarkEdit/wiki/Theming). Keep personal overrides in `editor.css` instead of modifying the installed theme.

## Installation

Install from the [MarkEdit Extension Registry](https://markedit-app.github.io/extensions/#markedit-theme-vscode).

Fresh CSS installations select VS Code for both appearances without restarting. When updating an enabled JavaScript installation to CSS, relaunch once to select its replacement automatically. Legacy theme-specific customizations are not transferred.

## Settings

The CSS theme works like a built-in theme: choose its light and dark palettes in **Settings**. Switching CSS themes does not require restarting.

The following configuration applies **only to the legacy JavaScript build**. In [settings.json](https://github.com/MarkEdit-app/MarkEdit/wiki/Customization#advanced-settings), its defaults are:

```json
{
  "extension.markeditThemeVSCode": {
    "enabledMode": "both"
  }
}
```

- `enabledMode`: Enabled color scheme (`both`, `light`, `dark`, or `none` to disable).

For legacy color overrides, see the [MarkEdit-theming customization guide](https://github.com/MarkEdit-app/MarkEdit-theming/wiki#customization).

## Development

The [CSS stylesheet](dist/markedit-theme-vscode.css) is authored directly and needs no build step.

`yarn install && yarn build` rebuilds the **legacy JavaScript** locally in `dist`, preserving the CSS file. It does not install or copy either build into MarkEdit.

## Credits

The palettes and syntax colors are adapted from [@uiw/codemirror-theme-vscode](https://github.com/uiwjs/react-codemirror) v4.24.0. The CSS retains this port's dark text and selection adjustments without imposing the upstream font family. Editor controls use the palettes adapted to MarkEdit. Attribution and the MIT license are included in the stylesheet.
