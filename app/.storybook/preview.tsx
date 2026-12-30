import React from "react";
import type { Preview } from "@storybook/nextjs-vite";
import { ThemeProvider } from "@mui/material";
import MuiTheme from "../layouts/MuiTheme";

const preview: Preview = {
  decorators: [
    (Story) => (
      <ThemeProvider theme={MuiTheme}>
        <Story />
      </ThemeProvider>
    ),
  ],

  parameters: {
    actions: { argTypesRegex: "^on[A-Z].*" },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
  },

  tags: ["autodocs"],
};

export default preview;
