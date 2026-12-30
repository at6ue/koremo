import { Meta, StoryObj } from "@storybook/nextjs-vite";
import RakutenWebServicesAttribution from "../components/RakutenWebServicesAttribution";

const meta: Meta<typeof RakutenWebServicesAttribution> = {
  component: RakutenWebServicesAttribution,
};

export default meta;
type Story = StoryObj<typeof RakutenWebServicesAttribution>;

export const Default: Story = {};
