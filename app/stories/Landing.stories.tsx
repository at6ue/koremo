import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { userEvent, within } from "storybook/test";
import Landing from "../components/Landing";

const meta = {
  component: Landing,
  args: {
    hasItemsInWishList: false,
    start: () => {},
  },
} satisfies Meta<typeof Landing>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    keywords: [],
  },
};

export const 入力欄を追加できる: Story = {
  args: {
    keywords: [],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const addButton = await canvas.getAllByRole("button", {
      name: /追加/i,
    });
    await userEvent.click(addButton[0]);
  },
};
