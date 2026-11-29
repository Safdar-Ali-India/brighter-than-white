// Demo logos bundled with the site so nothing is fetched from outside it.

export type SampleId = "framesnap" | "reviewmate" | "safdash";

export const SAMPLES: { id: SampleId; label: string; url: string; type: string }[] = [
  { id: "framesnap", label: "FrameSnap", url: "/samples/framesnap.svg", type: "image/svg+xml" },
  { id: "reviewmate", label: "ReviewMate", url: "/samples/reviewmate.svg", type: "image/svg+xml" },
  { id: "safdash", label: "SafDash", url: "/samples/safdash.svg", type: "image/svg+xml" },
];

export async function makeSample(id: SampleId): Promise<File> {
  const sample = SAMPLES.find((entry) => entry.id === id);
  if (!sample) throw new Error("Unknown sample");
  const response = await fetch(sample.url);
  if (!response.ok) throw new Error("Could not load the sample");
  const blob = await response.blob();
  return new File([blob], sample.url.split("/").pop()!, { type: sample.type });
}
