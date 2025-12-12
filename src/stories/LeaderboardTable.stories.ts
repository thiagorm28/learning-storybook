import type { Meta, StoryObj } from "@storybook/react-vite";

import { LeaderboardTable } from "./LeaderboardTable";
import { expect } from "storybook/test";

const meta = {
  title: "MyProject/LeaderboardTable",
  component: LeaderboardTable,
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ["autodocs"],
  parameters: {
    // More on how to position stories at: https://storybook.js.org/docs/configure/story-layout
    layout: "centered",
  },
  args: {
    teams: [
      {
        name: "Team A",
        wods: [
          { name: "WOD 1", score: "200" },
          { name: "WOD 2", score: "200" },
          { name: "WOD 3", score: "200" },
        ],
        totalScore: 600,
      },
      {
        name: "Team B",
        wods: [
          { name: "WOD 1", score: "200" },
          { name: "WOD 2", score: "300" },
          { name: "WOD 3", score: "200" },
        ],
        totalScore: 700,
      },
      {
        name: "Team C",
        wods: [
          { name: "WOD 1", score: "100" },
          { name: "WOD 2", score: "100" },
          { name: "WOD 3", score: "250" },
        ],
        totalScore: 550,
      },
      {
        name: "Team D",
        wods: [
          { name: "WOD 1", score: "100" },
          { name: "WOD 2", score: "100" },
          { name: "WOD 3", score: "100" },
        ],
        totalScore: 300,
      },
      {
        name: "Team E",
        wods: [
          { name: "WOD 1", score: "100" },
          { name: "WOD 2", score: "100" },
          { name: "WOD 3", score: "300" },
        ],
        totalScore: 500,
      },
    ],
  },
} satisfies Meta<typeof LeaderboardTable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Complete: Story = {
  args: { showDarkModeToggle: true, highlightTop3: true },
  play: async ({ canvas, userEvent }) => {
    const darkModeToggle = canvas.getByTestId("dark-mode-toggle");
    await userEvent.click(darkModeToggle);

    await expect(darkModeToggle).toHaveTextContent("Light Mode");
  },
};

export const Basic: Story = {
  args: { showDarkModeToggle: false, highlightTop3: false },
};

export const CompleteWithLongTeamNames: Story = {
  args: {
    teams: [
      {
        name: "Team With a Very Long Name A, Really Long Indeed",
        wods: [
          { name: "WOD 1", score: "100" },
          { name: "WOD 2", score: "100" },
          { name: "WOD 3", score: "300" },
        ],
        totalScore: 500,
      },
    ],
    showDarkModeToggle: true,
    highlightTop3: true,
  },
  globals: {
    viewport: { value: "mobile1", isRotated: false },
  },
};
