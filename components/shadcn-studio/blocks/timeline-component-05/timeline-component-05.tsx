import type {ReactNode} from "react";

import {Badge} from "@/components/ui/badge";

export interface Release {
  version: string;
  date: string;
  content: ReactNode;
}

interface ChangelogContentProps {
  releases: Release[];
}

export const ChangelogContent = ({releases}: ChangelogContentProps) => {
  return (
    <div className="w-full">
      {releases.map((release) => (
        <div key={release.version} data-timeline-step className="relative flex justify-end gap-2 md:gap-4">
          {/* Coluna esquerda sticky (desktop) */}
          <div className="sticky top-24 flex w-36 shrink-0 flex-col items-end gap-2 self-start pb-4 max-md:hidden">
            <Badge
              className="h-auto w-auto justify-end rounded-sm border border-[#474F61]/50 bg-[#1E242D] px-2.5 py-1 text-sm font-medium text-white"
              style={{fontFamily: "var(--font-bespoke), var(--font-accent)"}}>
              {release.version}
            </Badge>

            <div
              className="text-right text-sm font-medium text-[#7A8CA9]"
              style={{fontFamily: "var(--font-chillax), var(--font-body)"}}>
              {release.date}
            </div>
          </div>

          {/* Linha central com marcador */}
          <div className="flex flex-col items-center">
            <div className="sticky top-24 z-10 mb-11 flex size-6 items-center justify-center rounded-full bg-[#101319]">
              <span className="flex size-4.5 shrink-0 items-center justify-center rounded-full bg-[#FD0002]/20">
                <span className="size-3 rounded-full bg-[#FD0002]" />
              </span>
            </div>

            <div className="relative -mt-13.5 w-px flex-1 bg-[#474F61]/25">
              <span data-timeline-line className="absolute inset-0 block w-px origin-top bg-[#474F61]" />
            </div>
          </div>

          {/* Conteúdo à direita */}
          <div className="flex min-w-0 flex-1 flex-col gap-4 pb-11 pl-3 md:pl-6 lg:pl-9">
            {/* Mobile badge e rótulo acima do conteúdo */}
            <div className="flex flex-col gap-1.5 md:hidden">
              <Badge
                className="h-auto w-fit rounded-sm border border-[#474F61]/50 bg-[#1E242D] px-2.5 py-1 text-sm font-medium text-white"
                style={{fontFamily: "var(--font-bespoke), var(--font-accent)"}}>
                {release.version}
              </Badge>

              <div
                className="text-sm font-medium text-[#7A8CA9]"
                style={{fontFamily: "var(--font-chillax), var(--font-body)"}}>
                {release.date}
              </div>
            </div>

            {release.content}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ChangelogContent;
