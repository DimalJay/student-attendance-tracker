import type { ThemeConfig } from 'antd'

// Values come from the variables in the Figma file.
export const theme: ThemeConfig = {
  token: {
    colorPrimary: '#0958d9',
    colorPrimaryBg: '#e6f4ff',
    colorText: '#1f1f1f',
    colorSplit: '#f0f0f0',
    colorBgLayout: '#f5f5f5',
    fontFamily: "'Inter Variable', system-ui, sans-serif",
  },
  components: {
    Menu: {
      itemBg: 'transparent',
      itemHeight: 44,
      itemMarginInline: 8,
      iconMarginInlineEnd: 16,
      activeBarBorderWidth: 0,
    },
    Typography: {
      fontSizeHeading1: 24,
      lineHeightHeading1: 32 / 24,
      titleMarginBottom: 0,
    },
    Table: {
      headerBg: '#ffffff',
      headerColor: '#1f1f1f',
      headerSplitColor: 'transparent',
      borderColor: '#f0f0f0',
      footerBg: '#ffffff',
      footerColor: '#595959',
      rowHoverBg: '#fafafa',
      cellPaddingBlock: 14,
      cellPaddingInline: 16,
    },
    Tag: {
      defaultBg: '#f5f5f5',
      defaultColor: '#1f1f1f',
    },
    Button: {
      fontWeight: 500,
    },
    Input: {
      activeBorderColor: '#0958d9',
      hoverBorderColor: '#4096ff',
    },
  },
}
