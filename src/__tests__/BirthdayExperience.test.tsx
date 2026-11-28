import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { BirthdayExperience } from "@/components/BirthdayExperience";
import { PortraitFrame } from "@/components/effects/PortraitFrame";
import { BIRTHDAY_CONTENT } from "@/data/birthday-content";
import type { BirthdayExperienceData } from "@/types/birthday";
import { setTestReducedMotion } from "../../vitest.setup";

describe("Ashi Didi Birthday Experience", () => {
  beforeEach(() => {
    setTestReducedMotion(true);
    vi.restoreAllMocks();
  });

  it("renders Intro first with no audio autoplay and advances through all 7 scenes, cake wish, hidden surprise, and replay", () => {
    render(<BirthdayExperience />);

    // Music must never autoplay
    const musicBtn = screen.getByRole("button", {
      name: /play background birthday music/i,
    });
    expect(musicBtn).toHaveAttribute("aria-pressed", "false");
    expect(musicBtn).toHaveTextContent("Music: Off");

    // Scene 1: Intro
    expect(screen.getByText("Some bonds are beyond words...")).toBeInTheDocument();
    expect(
      screen.getByText("And some blessings are called sisters.")
    ).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole("button", { name: /open your birthday surprise/i })
    );

    // Scene 2: Reveal
    expect(screen.getByText("29 NOVEMBER")).toBeInTheDocument();
    expect(screen.getByText("HAPPY BIRTHDAY")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "ASHI DIDI" })).toBeInTheDocument();
    // No photo rendered when suppliedPhotoPath is null
    expect(screen.queryByRole("img", { name: /portrait/i })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /read my letter/i }));

    // Scene 3: Heartfelt Message
    expect(
      screen.getByText(/having you as my elder sister is one of the beautiful blessings/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/Happy Birthday, Ashi Didi!/i)).toBeInTheDocument();
    expect(screen.getByText(/Your Little Brother\./i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /explore our bond/i }));

    // Scene 4: Sibling Bond
    expect(screen.getByRole("heading", { name: "Endless Memories" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Little Fights" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Always Family" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Endless Wishes" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /light the birthday cake/i }));

    // Scene 5: Cake Celebration
    expect(
      screen.getByRole("heading", { name: "Make a Wish, Didi!" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: /five glowing candles/i })
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/Your wish is sent upward/i)
    ).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /blow out the candles/i }));
    expect(
      screen.getByRole("img", { name: /extinguished candles/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/Your wish is sent upward/i)).toBeInTheDocument();
    expect(screen.getByTestId("confetti-reduced-glow")).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole("button", { name: /continue to final chapter/i })
    );

    // Scene 6: Hidden Surprise (locked before CTA)
    expect(
      screen.queryByText(
        /I don't say it every day, but I am genuinely lucky to have you as my sister/i
      )
    ).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /^one last surprise$/i }));
    expect(
      screen.getByText(
        /I don't say it every day, but I am genuinely lucky to have you as my sister/i
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Happy Birthday once again!/i)
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /see final wish/i }));

    // Scene 7: Final Wish & Replay
    expect(
      screen.getByRole("heading", {
        name: "One Sister. A Million Memories. An Endless Bond.",
      })
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /replay celebration/i }));

    // Returned to Intro & reset cake + surprise states
    expect(screen.getByText("Some bonds are beyond words...")).toBeInTheDocument();

    // Jump via chapter nav to Cake to confirm candles reset to lit
    fireEvent.click(
      screen.getByRole("button", { name: "Chapter 5: Make a Wish" })
    );
    expect(
      screen.getByRole("img", { name: /five glowing candles/i })
    ).toBeInTheDocument();

    // Jump to Surprise to confirm hidden note is locked again
    fireEvent.click(
      screen.getByRole("button", { name: "Chapter 6: Hidden Surprise" })
    );
    expect(
      screen.queryByText(/genuinely lucky to have you as my sister/i)
    ).not.toBeInTheDocument();
  });

  it("handles missing microphone gracefully without blocking candle blow-out", async () => {
    render(<BirthdayExperience />);
    fireEvent.click(
      screen.getByRole("button", { name: "Chapter 5: Make a Wish" })
    );

    fireEvent.click(
      screen.getByRole("button", { name: /use microphone to blow/i })
    );

    await waitFor(() => {
      expect(
        screen.getByText(/microphone unavailable — use the button above anytime/i)
      ).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("button", { name: /blow out the candles/i }));
    expect(
      screen.getByRole("img", { name: /extinguished candles/i })
    ).toBeInTheDocument();
  });

  it("handles missing or unsupported audio safely when toggling music", async () => {
    const customData: BirthdayExperienceData = {
      ...BIRTHDAY_CONTENT,
      audio: {
        trackTitle: "Test Track",
        localAudioPath: "/audio/nonexistent.mp3",
      },
    };

    render(<BirthdayExperience data={customData} />);
    const toggle = screen.getByRole("button", {
      name: /play background birthday music/i,
    });
    fireEvent.click(toggle);

    await waitFor(() => {
      expect(screen.getByRole("status")).toBeInTheDocument();
    });
    expect(toggle).toHaveAttribute("aria-pressed", "false");
  });

  it("toggles music state on and off when Web Audio API is available", async () => {
    const createGainMock = () => ({
      gain: { value: 0, setValueAtTime: vi.fn(), exponentialRampToValueAtTime: vi.fn() },
      connect: vi.fn(),
    });
    const createOscMock = () => ({
      type: "sine",
      frequency: { setValueAtTime: vi.fn() },
      connect: vi.fn(),
      start: vi.fn(),
      stop: vi.fn(),
    });
    class FakeAudioContext {
      state = "running";
      currentTime = 0;
      destination = {};
      createGain = vi.fn(createGainMock);
      createOscillator = vi.fn(createOscMock);
      createBiquadFilter = vi.fn(() => ({
        type: "lowpass",
        frequency: { setValueAtTime: vi.fn() },
        connect: vi.fn(),
      }));
      resume = vi.fn(async () => undefined);
      suspend = vi.fn(async () => undefined);
      close = vi.fn(async () => undefined);
    }

    vi.stubGlobal("AudioContext", FakeAudioContext);

    render(<BirthdayExperience />);
    const toggle = screen.getByRole("button", {
      name: /play background birthday music/i,
    });
    fireEvent.click(toggle);

    await waitFor(() => {
      expect(toggle).toHaveAttribute("aria-pressed", "true");
      expect(toggle).toHaveTextContent("Music: On");
    });

    fireEvent.click(toggle);
    await waitFor(() => {
      expect(toggle).toHaveAttribute("aria-pressed", "false");
      expect(toggle).toHaveTextContent("Music: Off");
    });
  });

  it("falls back cleanly when a supplied portrait asset fails to load", () => {
    render(
      <PortraitFrame
        photoPath="/images/missing-portrait.jpg"
        photoAlt="Portrait of Ashi Didi"
      />
    );

    const img = screen.getByRole("img", { name: "Portrait of Ashi Didi" });
    fireEvent.error(img);

    expect(
      screen.queryByRole("img", { name: "Portrait of Ashi Didi" })
    ).not.toBeInTheDocument();
    expect(screen.getByText("A")).toBeInTheDocument();
  });
});
