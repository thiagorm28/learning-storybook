import React, { useState } from "react";
import "./leaderboard-table.css";

// Types
export type Wod = {
  name: string;
  score: string;
};

export type Team = {
  name: string;
  wods: Wod[];
  totalScore: number;
};

export interface LeaderboardTableProps {
  teams: Team[];
  showDarkModeToggle?: boolean;
  highlightTop3?: boolean;
}

export const LeaderboardTable = ({
  teams,
  showDarkModeToggle = false,
  highlightTop3 = false,
}: LeaderboardTableProps) => {
  const [darkMode, setDarkMode] = useState(false);
  const wodNames = teams[0]?.wods.map((w) => w.name) ?? [];

  const getRankClass = (index: number) => {
    if (!highlightTop3) return "";
    if (index === 0) return "rank-1";
    if (index === 1) return "rank-2";
    if (index === 2) return "rank-3";
    return "";
  };

  return (
    <header className={darkMode ? "dark" : ""}>
      <div className="storybook-leaderboard-table">
        {showDarkModeToggle && (
          <button
            className="dark-toggle-btn"
            data-testid="dark-mode-toggle"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        )}

        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Team</th>
              {wodNames.map((wod, index) => (
                <th key={index}>{wod}</th>
              ))}
              <th>Total</th>
            </tr>
          </thead>

          <tbody>
            {teams
              .sort((a, b) => b.totalScore - a.totalScore)
              .map((team, index) => (
                <tr key={index} className={getRankClass(index)}>
                  <td className="rank-col">{index + 1}</td>
                  <td className="team-name">{team.name}</td>

                  {team.wods.map((wod, i) => (
                    <td key={i}>{wod.score}</td>
                  ))}

                  <td className="total-score">{team.totalScore}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </header>
  );
};
