"use client";

import { Mail, MapPin, Send } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { AppPage, GroupBox } from "@/components/ui/Panel";
import { RetroButton } from "@/components/ui/RetroButton";
import { profile } from "@/data/profile";

type Status = { kind: "idle" } | { kind: "error"; message: string } | { kind: "sent" };

const fieldClass =
  "w-full appearance-none bg-surface px-2 py-1.5 text-ui text-ink bevel-sunken placeholder:text-ink-subtle focus-visible:outline-1 focus-visible:outline-title";

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: <Mail aria-hidden className="size-4" /> },
  {
    label: "GitHub",
    value: profile.links.github.label,
    href: profile.links.github.href,
    icon: <BrandIcon brand="github" />,
  },
  {
    label: "LinkedIn",
    value: profile.links.linkedin.label,
    href: profile.links.linkedin.href,
    icon: <BrandIcon brand="linkedin" />,
  },
];

export function ContactApp() {
  const id = useId();
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!message) {
      setStatus({ kind: "error", message: "Please write a message before sending." });
      return;
    }

    const params = new URLSearchParams({ subject: subject || "Hello from your portfolio", body: message });
    window.location.href = `mailto:${profile.email}?${params.toString().replace(/\+/g, "%20")}`;
    setStatus({ kind: "sent" });
  }

  return (
    <AppPage>
      <h2 className="text-lg font-semibold tracking-tight">Get in touch</h2>

      <GroupBox legend="Channels">
        <ul className="flex flex-col gap-2">
          {channels.map((channel) => (
            <li key={channel.label}>
              <a
                href={channel.href}
                {...(channel.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="flex items-center gap-3 px-1 py-1 text-ui hover:bg-highlight hover:text-surface focus-visible:focus-dotted"
              >
                {channel.icon}
                <span className="w-16 shrink-0 font-semibold">{channel.label}</span>
                <span className="min-w-0 truncate">{channel.value}</span>
              </a>
            </li>
          ))}
          <li className="flex items-center gap-3 px-1 py-1 text-ui">
            <MapPin aria-hidden className="size-4" />
            <span className="w-16 shrink-0 font-semibold">Location</span>
            <span>{profile.location}</span>
          </li>
        </ul>
      </GroupBox>

      <GroupBox legend="New message">
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
          <p className="text-ui text-ink-muted">
            Opens your email app with the message ready to send to {profile.email}.
          </p>
          <label htmlFor={`${id}-subject`} className="flex flex-col gap-1 text-ui">
            Subject
            <input id={`${id}-subject`} name="subject" className={fieldClass} placeholder="Hello Yunesh" />
          </label>
          <label htmlFor={`${id}-message`} className="flex flex-col gap-1 text-ui">
            Message
            <textarea
              id={`${id}-message`}
              name="message"
              rows={5}
              className={`${fieldClass} block resize-y`}
              aria-invalid={status.kind === "error"}
              aria-describedby={`${id}-status`}
              onChange={() => status.kind === "error" && setStatus({ kind: "idle" })}
            />
          </label>
          <div className="flex flex-wrap items-center gap-3">
            <RetroButton type="submit">
              <Send aria-hidden className="size-3.5" />
              Send
            </RetroButton>
            <p id={`${id}-status`} role="status" className="text-ui">
              {status.kind === "error" && <span className="text-tone-red">{status.message}</span>}
              {status.kind === "sent" && (
                <span className="text-ink-muted">
                  Your email app should open now. If it didn’t, write to {profile.email}.
                </span>
              )}
            </p>
          </div>
        </form>
      </GroupBox>
    </AppPage>
  );
}
