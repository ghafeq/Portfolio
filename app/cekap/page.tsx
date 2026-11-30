import type { Metadata } from "next";
import {
  CEKAP_SCREENS,
  CaseStudyClip,
  CaseStudyFeature,
  CaseStudyHero,
  CaseStudyIndex,
  CaseStudyNext,
  CaseStudyMeta,
  CaseStudySection,
  CaseStudyStat,
  DeviceMockups,
  ImageLightbox,
  ScrollReveal,
  projectAsset,
} from "../components";

export const metadata: Metadata = {
  title: "CEKAP — Shafiq Efféndy",
};

const ux = (file: string) => projectAsset("Cekap/UX", file);

const meta: [string, string][] = [
  ["Role", "Research, UX, design system, front end"],
  ["Timeline", "May 2026 - Present"],
  ["Team", "Self-Initiated Project"],
  ["Status", "CEKAP v.1 built, not yet tested with travellers"],
  ["Design", "Figma"],
  ["Build", "Expo React Native, Claude Code"],
];

const call = (file: string) => projectAsset("Cekap/Calls", file);

// Every call screenshot is exported at the same size.
const CALL_SCREEN = { width: 4096, height: 2304 };

const calls = [
  {
    title: "Manual check-ins instead of location tracking",
    body: "GPS is unreliable around large terminal buildings, and continuous location creates a trail I would have to secure and explain. Manual check-ins work offline and need no location trail. A stressed traveller may forget to tap, so the button sits on the lock screen and the app falls back to the last confirmed step.",
    image: {
      ...CALL_SCREEN,
      src: call("Manual Checkpoints.png"),
      alt: "A phone lock screen showing a CEKAP live activity: on track, step 1 of 8, next check in online, with a Mark as Complete button.",
    },
  },
  {
    title: "Going offline marks data as unconfirmed",
    body: "Saved data stays usable offline, but the app can no longer see changes. Each item is marked confirmed, live, likely, last known or unconfirmed, and advice gets more cautious as data ages. On reconnecting, any flight or gate change is announced.",
    image: {
      ...CALL_SCREEN,
      src: call("Offline State.png"),
      alt: "Two CEKAP screens while offline. One flags a delayed flight under a You're offline banner. The other explains the saved journey is available but flight and gate changes cannot be confirmed, last updated at 8:15 AM.",
    },
  },
  {
    title: "A Rest Window after each checkpoint",
    body: "After each step, the app shows how many minutes the traveller can sit before moving on, based on their own walking pace. It is the calculation we got wrong at KLIA2.",
    image: {
      ...CALL_SCREEN,
      src: call("Rest Window.png"),
      alt: "Three Rest Window screens counting 5, 16 and 9 minutes. The centre one confirms arrival at KLIA Terminal 1 and lists nearby surau, toilets and seating.",
    },
  },
];

// The build section is written but held back. Set to true to show it.
const SHOW_BUILD = false;

const build = (file: string) => projectAsset("Cekap/Build", file);

const expoBuild = {
  src: build("Expo Build.mp4"),
  poster: build("Expo Build.jpg"),
  label:
    "A screen recording of CEKAP on an iPhone. The traveller picks Scan or Upload, scans a boarding pass, waits while the app reads it, and lands on the journey screen for Kuala Lumpur to Sibu with the first step, drop your bags, and a checklist of things to keep ready.",
  width: 588,
  height: 1278,
};

const metrics = [
  {
    value: "3",
    title: "Tasks in the test plan",
    body: "Decide whether resting is safe. Read a departure change after reconnecting. Find the way forward after a missed flight.",
  },
  {
    value: "4",
    title: "Signals I would track",
    body: "How often people correctly decide to rest or move, whether they mistake saved data for live data, and how many check-ins they skip. SUS and AttrakDiff scores, since the app is meant to feel calm.",
  },
  {
    value: "3",
    title: "Predictions logged before session one",
    body: "The design is too calm and someone misses an urgent step. Someone reads saved information as current. Someone opens the airline app first.",
  },
  {
    value: "0",
    title: "Travellers tested so far",
    body: "Recruitment fell through twice, so this page reports no test results.",
    // The number the other three are waiting on.
    emphasis: true,
  },
];

/** An illustration sized from its own pixels, so nothing is cropped. Sits in
    the text column; click to open it full screen. */
function Figure({
  alt,
  height,
  src,
  width,
}: {
  alt: string;
  height: number;
  src: string;
  width: number;
}) {
  return (
    <ScrollReveal className="case-study-media case-study-media-column">
      <figure className="case-study-media-figure">
        <div className="case-study-media-frame">
          <ImageLightbox
            alt={alt}
            height={height}
            sizes="(max-width: 880px) 100vw, 880px"
            src={src}
            width={width}
          />
        </div>
      </figure>
    </ScrollReveal>
  );
}

export default function CekapPage() {
  return (
    <main className="case-study flex-1 bg-(--app-layer-background) text-(--text-primary)">
      <div className="wrapper px-6 pt-16 pb-16 sm:px-10">
        <CaseStudyHero
          lede="Airport guidance for the day you have the least capacity to think."
          title="CEKAP"
        />

        <ScrollReveal className="case-study-figure case-study-fan mt-6">
          <DeviceMockups
            eager
            images={CEKAP_SCREENS}
            sizes="(max-width: 720px) 30vw, 240px"
          />
        </ScrollReveal>

        <CaseStudyMeta items={meta} />

        <CaseStudySection
          copy="March 2025. Weeks after surgery for a herniated disc, I flew from KLIA2 with my sister. We dropped bags upstairs, went down a floor so I could sit, as my recovery required, then misjudged how long the walk back would take. We reached security ten minutes after it closed for our flight. The flight left without us."
          title="March 2025: a missed flight at KLIA2"
        />

        <CaseStudySection
          copy="Airport timings assume a traveller who walks, stands, reads signs and pays attention at an average rate. Many people fall below that some of the time. The limit can be permanent, such as a mobility or sensory condition; temporary, such as recovery from surgery; or situational, such as carrying bags through a terminal you have never used. CEKAP has to work for all of these without asking the traveller to say which one applies."
          title="Airports plan for an average traveller"
        >
          <Figure
            alt="A grid of four abilities, move, hear, see and focus, across permanent, temporary and situational limits, running from few people affected to more. Move: wheelchair user, recovering from knee surgery, pushing a trolley with two cases. Hear: deaf traveller, ear infection, missing a gate announcement in a noisy hall. See: low vision, forgot glasses at home, glare on a phone screen near terminal windows. Focus: low vision, exhaustion after a red-eye flight, running late in a crowded, unfamiliar terminal. About 1.3 billion people live with significant disability, 1 in 6 worldwide (WHO, 2023)."
            height={2127}
            src={ux("Inclusive_Design.png")}
            width={4096}
          />
        </CaseStudySection>

        <CaseStudySection
          copy={[
            "I compared seven airport and airline products, including MYairports, Malaysia Airlines, AirAsia MOVE, Batik Air and Firefly, against nine capabilities.",
            "Flight status, check-in, maps and boarding details are covered by several apps each. What none of them do is help the traveller act on that information. Someone can know the gate and departure time and still not know whether they have time to sit, whether a queue will make them late, or which task to do first.",
            "So CEKAP does not repeat that information. It reads what the airline already publishes and turns it into a next step.",
          ]}
          title="Existing apps cover information, not decisions"
        >
          <Figure
            alt="A heatmap of seven airport and airline products across nine capabilities. Every product covers information well, and coverage falls away for cognitive load, recovery and shared awareness."
            height={1349}
            src={ux("Landscape_Gap_Heatmap.png")}
            width={4096}
          />
        </CaseStudySection>

        <CaseStudySection
          copy={[
            "Interviews fell through twice, so I used desk research and graded each source by what it could support: official pages for timing rules, news for incidents, reviews for what goes wrong.",
            "Five findings held: long walking distances, Terminal 1 and 2 booked as one airport, failures that cascade (the 2023 Aerotrain breakdown stranded 114 passengers), queues no one can estimate, and check-in and gate deadlines that differ by airline and are never added up for the traveller.",
            "It cannot say how often this happens or whether anyone would install the app. That needs testing with travellers.",
          ]}
          title="Desk research in place of interviews"
        />

        <CaseStudySection
          copy="CEKAP combines the airline deadline, the traveller's pace, their last check-in and how old the data is into one next step."
          title="Three design decisions"
        >
          <div className="grid gap-4">
            {calls.map(({ title, body, image }) => (
              <CaseStudyFeature image={image} key={title} title={title}>
                {body}
              </CaseStudyFeature>
            ))}
          </div>
        </CaseStudySection>

        {SHOW_BUILD && (
          <CaseStudySection
            copy="Claude Code built each screen from the Figma file, and two audit agents checked it for accessibility and against the design. I set the scope and approved every push to main."
            title="Built from Figma to Expo with Claude Code"
          >
            <ScrollReveal className="case-study-diagram">
              <ImageLightbox
                alt="A swimlane flowchart with four lanes: approver, frontend engineer, a11y-tester and design-qa. The approver agrees scope, then the frontend engineer cuts a feature branch and reads the Figma design. The a11y-tester runs a WCAG pre-audit on Figma, and the approver clears any blockers. The frontend engineer sets up theme tokens and assets, builds the screen and runs tsc and expo lint, looping back to the build on failure. The a11y-tester audits the built app while design-qa compares it with Figma. A fix loop returns to static checks. The approver approves the push, then a commit and pull request go to main."
                height={830}
                sizes="(max-width: 720px) 100vw, 640px"
                src={build("Design to Code Swimlane.svg")}
                width={680}
              />
            </ScrollReveal>

            <CaseStudyClip
              title="The result, running on a phone."
              video={expoBuild}
            >
              The Expo build on an iPhone. A traveller scans a boarding pass,
              the app reads the flight from it, and the journey opens on the
              first step: drop your bags at the Malaysia Airlines counter, with
              a short list of what to keep ready.
            </CaseStudyClip>
          </CaseStudySection>
        )}

        <CaseStudySection title="Test plan and current evidence">
          <div className="grid gap-4 sm:grid-cols-2">
            {metrics.map(({ value, title, body, emphasis }) => (
              <CaseStudyStat
                emphasis={emphasis}
                key={title}
                title={title}
                value={value}
              >
                {body}
              </CaseStudyStat>
            ))}
          </div>
        </CaseStudySection>

        <CaseStudySection
          copy={[
            "The open question is whether travellers would use CEKAP alongside their airline app.",
            "I cut Shared Awareness, which lets family follow the journey. It has the highest privacy risk and the least evidence, so it waits until the core journey is tested.",
            "Next: five think-aloud sessions, a comparison with an airline app, an offline recovery test and a POUR accessibility review.",
          ]}
          title="Next steps and open risks"
        />
      </div>
      <CaseStudyNext current="/cekap" />
      <CaseStudyIndex />
    </main>
  );
}
