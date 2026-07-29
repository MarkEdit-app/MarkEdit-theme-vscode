import { overrideThemes } from 'markedit-theming';
import { vscodeLight, vscodeDark } from '@uiw/codemirror-theme-vscode';

overrideThemes({
  light: { extension: vscodeLight },
  dark: {
    extension: vscodeDark,
    colors: {
      editor: {
        textColor: '#d4d4d4',
        selectionBackground: '#264f78',
      },
    },
  },
  options: { settingsKey: 'extension.markeditThemeVSCode' },
});
