import { useReducer } from "react";
import { gameReducer, getPlayerById } from "./state/gameReducer";
import { INITIAL_STATE } from "./state/types";
import { getCategoryById } from "./content/loader";

import Home from "./components/Home";
import PlayerSetup from "./components/PlayerSetup";
import ModeSelect from "./components/ModeSelect";
import CategorySelect from "./components/CategorySelect";
import RoundStart from "./components/RoundStart";
import HandOff from "./components/HandOff";
import Reveal from "./components/Reveal";
import Discussion from "./components/Discussion";
import Vote from "./components/Vote";
import Results from "./components/Results";
import FinalScore from "./components/FinalScore";
import BackgroundDecor from "./components/BackgroundDecor";

function categoryNamesFor(categoryIds: string[]): string[] {
  return categoryIds
    .map((id) => getCategoryById(id)?.name)
    .filter((name): name is string => !!name);
}

export default function App() {
  const [state, dispatch] = useReducer(gameReducer, INITIAL_STATE);
  const {
    phase,
    players,
    round,
    pendingMode,
    roundNumber,
    scores,
    achievementsEarned,
    newAchievements,
  } = state;

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-cream font-body">
      <BackgroundDecor />
      <div className="relative z-10 mx-auto h-full max-w-md">
        {phase === "home" && (
          <Home onStart={() => dispatch({ type: "START_SETUP" })} />
        )}

        {phase === "setup" && (
          <PlayerSetup
            onConfirm={(players) => dispatch({ type: "CONFIRM_PLAYERS", players })}
          />
        )}

        {phase === "selectMode" && (
          <ModeSelect onConfirm={(mode) => dispatch({ type: "CONFIRM_MODE", mode })} />
        )}

        {phase === "selectCategoryMode" && (
          <CategorySelect
            mode={pendingMode}
            onConfirm={(categoryIds) => dispatch({ type: "BEGIN_ROUND", categoryIds })}
          />
        )}

        {phase === "roundStart" && round && (
          <RoundStart
            roundNumber={roundNumber}
            categoryNames={categoryNamesFor(round.categoryIds)}
            mode={round.mode}
            firstPlayerName={getPlayerById(players, round.revealOrder[0]).name}
            onBegin={() => dispatch({ type: "BEGIN_REVEAL_LOOP" })}
          />
        )}

        {phase === "revealHandoff" && round && (
          <HandOff
            playerName={getPlayerById(players, round.revealOrder[round.activePlayerIndex]).name}
            purpose="reveal"
            onConfirm={() => dispatch({ type: "CONFIRM_HANDOFF" })}
          />
        )}

        {phase === "reveal" && round && (() => {
          const activePlayer = getPlayerById(players, round.revealOrder[round.activePlayerIndex]);
          const isImposter = activePlayer.id === round.imposterId;
          return (
            <Reveal
              playerName={activePlayer.name}
              word={isImposter ? round.imposterWord : round.normalWord}
              isImposter={isImposter}
              alreadyRevealed={!!round.revealed[activePlayer.id]}
              onHide={() => dispatch({ type: "HIDE_CARD" })}
            />
          );
        })()}

        {phase === "discussion" && round && (
          <Discussion
            categoryNames={categoryNamesFor(round.categoryIds)}
            onStartVoting={() => dispatch({ type: "BEGIN_VOTING" })}
          />
        )}

        {phase === "voteHandoff" && round && (
          <HandOff
            playerName={getPlayerById(players, round.voteOrder[round.activePlayerIndex]).name}
            purpose="vote"
            onConfirm={() => dispatch({ type: "CONFIRM_HANDOFF" })}
          />
        )}

        {phase === "vote" && round && (
          <Vote
            voter={getPlayerById(players, round.voteOrder[round.activePlayerIndex])}
            players={players}
            onCastVote={(suspectId) =>
              dispatch({
                type: "CAST_VOTE",
                voterId: round.voteOrder[round.activePlayerIndex],
                suspectId,
              })
            }
          />
        )}

        {phase === "results" && round && (
          <Results
            players={players}
            votes={round.votes}
            imposterId={round.imposterId}
            normalWord={round.normalWord}
            imposterWord={round.imposterWord}
            mode={round.mode}
            scores={scores}
            achievementsEarned={achievementsEarned}
            newAchievements={newAchievements}
            onPlayAgain={() => dispatch({ type: "PLAY_AGAIN" })}
            onNewRound={() => dispatch({ type: "NEW_ROUND" })}
            onEndGame={() => dispatch({ type: "END_GAME" })}
          />
        )}

        {phase === "finalScore" && (
          <FinalScore
            players={players}
            scores={scores}
            achievementsEarned={achievementsEarned}
            onStartNewGame={() => dispatch({ type: "RESTART" })}
          />
        )}
      </div>
    </div>
  );
}
